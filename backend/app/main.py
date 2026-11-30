from collections.abc import AsyncIterator, Callable
from contextlib import asynccontextmanager
from hashlib import sha256
from pathlib import Path
from sqlite3 import Error as SQLiteError
from typing import Annotated
from uuid import uuid4

from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse

from .catalog_data import CATALOG_DB, get_service
from .http_boundaries import (
    ANALYZE_STYLE_PATH,
    APIHeadersMiddleware,
    LimitedImageBodyMiddleware,
)
from .idempotency import IdempotencyStore, Replay
from .image_input import decode_image
from .schemas import AnalyzeStyleRequest, MatchedGalleryItem, StyleAnalysisResponse, StyleGoal
from .settings import DEFAULT_DB, DEFAULT_NAMESPACE, Settings, normalize_origins
from .telemetry import REQUEST_ID_HEADER, RequestTelemetryMiddleware, normalized_idempotency_key

VERSION = "1.0.0"


def demo_recommendation(goal: StyleGoal) -> StyleAnalysisResponse:
    """Genera ejemplos de catálogo por objetivo sin inferir atributos de la imagen."""
    ref_id = str(uuid4())
    if goal == "dramatico":
        main_svc = get_service("pestanas-volumen-ruso") or CATALOG_DB["pestanas-volumen-ruso"]
        alt1 = get_service("pestanas-hibridas")
        alt2 = get_service("unas-nail-art")
        return StyleAnalysisResponse(
            mode="demo",
            status="success",
            confidence=0.92,
            detected_style="Volumen Ruso Efecto Cat-Eye con Curvatura D",
            category="pestanas",
            recommended_service=main_svc,
            alternative_services=[s for s in [alt1, alt2] if s],
            reasoning="Ejemplo de catálogo para el objetivo de volumen marcado.",
            prep_tips="Acude a la cita sin restos de máscara de pestañas. Evita cafeína 2 horas antes de tu turno.",
            reference_id=ref_id,
            matched_gallery_images=[
                MatchedGalleryItem(url="/pestañas 3.jpeg", title="Volumen Ruso en R.S Studio"),
                MatchedGalleryItem(url="/pestañas.jpeg", title="Acabado de salón"),
            ],
        )
    elif goal == "evento":
        main_svc = get_service("unas-nail-art") or CATALOG_DB["unas-nail-art"]
        alt1 = get_service("unas-acrilicas-elegantes")
        alt2 = get_service("cejas-laminado")
        return StyleAnalysisResponse(
            mode="demo",
            status="ambiguous",
            confidence=0.78,
            detected_style="Nail Art en Tendencia / Estructura Esculpida",
            category="unas",
            recommended_service=main_svc,
            alternative_services=[s for s in [alt1, alt2] if s],
            reasoning="Ejemplo de catálogo para explorar opciones de evento.",
            prep_tips="No cortes ni retires cutículas los días previos a la sesión.",
            reference_id=ref_id,
            matched_gallery_images=[
                MatchedGalleryItem(url="/uñas 1.jpeg", title="Trabajo real de uñas en R.S Studio"),
            ],
        )
    else:
        main_svc = get_service("pestanas-clasicas") or CATALOG_DB["pestanas-clasicas"]
        alt1 = get_service("pestanas-lifting")
        alt2 = get_service("cejas-microblading")
        return StyleAnalysisResponse(
            mode="demo",
            status="success",
            confidence=0.89,
            detected_style="Efecto Natural Pelo a Pelo (Clásicas)",
            category="pestanas",
            recommended_service=main_svc,
            alternative_services=[s for s in [alt1, alt2] if s],
            reasoning="Ejemplo de catálogo para explorar un efecto natural o diario.",
            prep_tips="Evita usar rizador manual 24 horas antes de tu aplicación.",
            reference_id=ref_id,
            matched_gallery_images=[
                MatchedGalleryItem(url="/pestañas.jpeg", title="Pestañas clásicas en R.S Studio"),
                MatchedGalleryItem(
                    url="/pestañas 2.jpeg", title="Lifting natural realizado en el estudio"
                ),
            ],
        )


def operation_key(value: str | None) -> str:
    key = normalized_idempotency_key(value)
    if key is None:
        raise HTTPException(status_code=400, detail="Idempotency-Key debe ser un UUID v4.")
    return key


def create_app(
    *,
    db_path: Path = DEFAULT_DB,
    namespace: str = DEFAULT_NAMESPACE,
    allowed_origins: tuple[str, ...] = (),
    recommender: Callable[[StyleGoal], StyleAnalysisResponse] = demo_recommendation,
) -> FastAPI:
    if not namespace.strip():
        raise ValueError("RS_STUDIO_NAMESPACE debe identificar un comercio configurado.")
    store = IdempotencyStore(db_path, namespace)

    @asynccontextmanager
    async def lifespan(_: FastAPI) -> AsyncIterator[None]:
        try:
            store.initialize()
        except (OSError, SQLiteError):
            raise RuntimeError("No se pudo inicializar la persistencia del asesor.") from None
        yield

    application = FastAPI(
        title="R.S Studio AI Style Advisor API",
        description="API de demostración del asesor de estilo.",
        version=VERSION,
        lifespan=lifespan,
        docs_url=None,
        redoc_url=None,
    )
    application.add_middleware(LimitedImageBodyMiddleware)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=normalize_origins(allowed_origins),
        allow_credentials=False,
        allow_methods=["POST"],
        allow_headers=["Content-Type", "Idempotency-Key"],
        expose_headers=["Retry-After", REQUEST_ID_HEADER],
    )
    application.add_middleware(APIHeadersMiddleware)
    application.add_middleware(RequestTelemetryMiddleware)

    @application.exception_handler(RequestValidationError)
    async def invalid_request(_: Request, __: RequestValidationError) -> JSONResponse:
        return JSONResponse(
            {"detail": "Los datos de la solicitud no son válidos."}, status_code=422
        )

    @application.get("/health")
    def health() -> dict[str, str]:
        return {"status": "ok", "service": "rs-studio-ai-advisor", "version": VERSION}

    @application.post(ANALYZE_STYLE_PATH)
    def analyze_style_endpoint(
        request: Request,
        payload: AnalyzeStyleRequest,
        idempotency_key: Annotated[str | None, Header(max_length=36)] = None,
    ) -> StyleAnalysisResponse:
        key = operation_key(idempotency_key)
        try:
            image = decode_image(payload.image_base64)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        goal = payload.user_goal or "natural"
        fingerprint = sha256(goal.encode() + b"\0" + image).hexdigest()

        try:
            reservation = store.claim(key, fingerprint)
            if reservation == "conflict":
                request.state.advisor_outcome = "conflict"
                raise HTTPException(
                    status_code=409, detail="La clave ya identifica otra solicitud."
                )
            if reservation == "pending":
                request.state.advisor_outcome = "pending"
                raise HTTPException(
                    status_code=409,
                    detail="La solicitud sigue en curso.",
                    headers={"Retry-After": "1"},
                )
            if isinstance(reservation, Replay):
                request.state.advisor_outcome = "replay"
                return StyleAnalysisResponse.model_validate_json(reservation.response)

            try:
                result = recommender(goal)
                store.complete(key, reservation, result.model_dump_json())
            except Exception:
                store.abandon_demo(key, reservation)
                raise
            request.state.advisor_outcome = "demo"
            return result
        except SQLiteError as exc:
            raise HTTPException(
                status_code=503,
                detail="El almacenamiento del asesor está temporalmente indisponible.",
                headers={"Retry-After": "1"},
            ) from exc

    return application


settings = Settings()
app = create_app(
    db_path=settings.idempotency_db or DEFAULT_DB,
    namespace=settings.namespace or DEFAULT_NAMESPACE,
    allowed_origins=settings.allowed_origins,
)
