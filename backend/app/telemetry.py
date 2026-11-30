import json
import logging
import sys
from hashlib import sha256
from time import perf_counter
from uuid import RFC_4122, UUID, uuid4

from starlette.datastructures import Headers, MutableHeaders
from starlette.responses import JSONResponse
from starlette.types import ASGIApp, Message, Receive, Scope, Send

from .http_boundaries import ANALYZE_STYLE_PATH, security_headers

REQUEST_ID_HEADER = "X-Request-ID"
OUTCOMES = frozenset({"demo", "replay", "conflict", "pending"})
logger = logging.getLogger("rs_studio.http")
logger.setLevel(logging.INFO)
logger.propagate = False
handler = logging.StreamHandler(sys.__stderr__)
handler.setFormatter(logging.Formatter("%(message)s"))
logger.addHandler(handler)


def normalized_idempotency_key(value: str | None) -> str | None:
    if value is None or len(value) != 36:
        return None
    try:
        key = UUID(value)
    except ValueError:
        return None
    if key.version == 4 and key.variant == RFC_4122 and str(key) == value.lower():
        return str(key)
    return None


def response_outcome(status_code: int, detail: object) -> str:
    if status_code >= 500:
        return "error"
    if isinstance(detail, str) and detail in OUTCOMES:
        return detail
    return "rejected" if status_code >= 400 else "completed"


class RequestTelemetryMiddleware:
    def __init__(self, app: ASGIApp) -> None:
        self.app = app

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        started = perf_counter()
        request_id = str(uuid4())
        status_code: int | None = None
        state = scope.setdefault("state", {})
        is_analysis = scope["method"] == "POST" and scope["path"].rstrip("/") == ANALYZE_STYLE_PATH
        key = (
            normalized_idempotency_key(Headers(scope=scope).get("idempotency-key"))
            if is_analysis
            else None
        )

        async def send_with_id(message: Message) -> None:
            nonlocal status_code
            if message["type"] == "http.response.start":
                status_code = message["status"]
                MutableHeaders(scope=message)[REQUEST_ID_HEADER] = request_id
            await send(message)

        try:
            await self.app(scope, receive, send_with_id)
        except Exception:
            if status_code is not None:
                raise RuntimeError("La respuesta HTTP no pudo completarse.") from None
            response = JSONResponse(
                {"detail": "El asesor no pudo completar la solicitud."},
                status_code=500,
                headers=security_headers(scope["scheme"]),
            )
            await response(scope, receive, send_with_id)
        finally:
            final_status = status_code if status_code is not None else 500
            logger.info(
                json.dumps(
                    {
                        "event": "http.request",
                        "request_id": request_id,
                        "idempotency_key": sha256(key.encode()).hexdigest() if key else None,
                        "latency_ms": round((perf_counter() - started) * 1000, 3),
                        "tokens_consumed": 0,
                        "status_code": final_status,
                        "outcome": response_outcome(final_status, state.get("advisor_outcome")),
                    },
                    separators=(",", ":"),
                )
            )
