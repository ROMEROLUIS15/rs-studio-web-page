import argparse
import json
import os
from dataclasses import dataclass
from hashlib import sha256
from io import BytesIO
from math import isfinite
from pathlib import Path
from time import perf_counter
from typing import Never
from warnings import catch_warnings, simplefilter

from PIL import Image, ImageOps
from pydantic import BaseModel, ConfigDict, Field, TypeAdapter, ValidationError

from backend.app.image_input import FORMATS, MAX_IMAGE_AXIS, MAX_IMAGE_BYTES, MAX_IMAGE_PIXELS
from evals.vision_gemini import LABELS, PROMPT, GeminiVision
from evals.vision_metrics import Observation, summarize

WORKTREE = Path(__file__).resolve().parents[1]
MAX_CASES = 100
MAX_MANIFEST_BYTES = 128 * 1024
MAX_NORMALIZED_BYTES = 32 * 1024 * 1024
INPUT_AXIS = 1024
JPEG_QUALITY = 85


class ManifestRow(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")
    image: str = Field(min_length=1)
    label: str


@dataclass(frozen=True)
class Case:
    label: str
    image: bytes


def read_bounded(path: Path, limit: int) -> bytes:
    if not path.is_file():
        raise ValueError("El conjunto requiere archivos regulares.")
    with path.open("rb") as source:
        data = source.read(limit + 1)
    if not data or len(data) > limit:
        raise ValueError("Un archivo excede el límite de tamaño o está vacío.")
    return data


def prepare_image(raw: bytes) -> bytes:
    try:
        with catch_warnings():
            simplefilter("error", Image.DecompressionBombWarning)
            with Image.open(BytesIO(raw), formats=list(FORMATS.values())) as source:
                width, height = source.size
                if (
                    not 0 < width <= MAX_IMAGE_AXIS
                    or not 0 < height <= MAX_IMAGE_AXIS
                    or width * height > MAX_IMAGE_PIXELS
                ):
                    raise ValueError("Dimensiones de imagen fuera de rango.")
                frame = ImageOps.exif_transpose(source).convert("RGB")
                frame.thumbnail((INPUT_AXIS, INPUT_AXIS))
                frame.info.clear()
        with BytesIO() as target:
            frame.save(target, "JPEG", quality=JPEG_QUALITY)
            return target.getvalue()
    except (
        OSError,
        SyntaxError,
        Image.DecompressionBombError,
        Image.DecompressionBombWarning,
    ) as exc:
        raise ValueError("Imagen inválida o corrupta.") from exc


def load_cases(manifest: Path, *, limit: int, worktree: Path = WORKTREE) -> list[Case]:
    if not 1 <= limit <= MAX_CASES:
        raise ValueError(f"El límite de solicitudes debe estar entre 1 y {MAX_CASES}.")
    try:
        if Path(os.path.abspath(manifest)).is_relative_to(worktree):
            raise ValueError("El manifiesto debe estar fuera del repositorio.")
        manifest = manifest.resolve(strict=True)
        if manifest.is_relative_to(worktree):
            raise ValueError("El manifiesto debe estar fuera del repositorio.")
        rows = TypeAdapter(list[ManifestRow]).validate_json(
            read_bounded(manifest, MAX_MANIFEST_BYTES)
        )
        if not 1 <= len(rows) <= limit:
            raise ValueError("El conjunto está vacío o excede el límite de solicitudes.")

        cases: list[Case] = []
        image_digests: set[bytes] = set()
        normalized_bytes = 0
        for row in rows:
            if row.label not in LABELS:
                raise ValueError("El manifiesto contiene una etiqueta fuera del catálogo.")
            relative_path = Path(row.image)
            if relative_path.is_absolute() or ".." in relative_path.parts:
                raise ValueError("Las imágenes deben estar dentro del conjunto privado.")
            path = (manifest.parent / relative_path).resolve(strict=True)
            if path.is_relative_to(worktree) or not path.is_relative_to(manifest.parent):
                raise ValueError("Las imágenes deben estar dentro del conjunto privado.")
            image = prepare_image(read_bounded(path, MAX_IMAGE_BYTES))
            digest = sha256(image).digest()
            if digest in image_digests:
                raise ValueError("El manifiesto contiene imágenes duplicadas.")
            image_digests.add(digest)
            normalized_bytes += len(image)
            if normalized_bytes > MAX_NORMALIZED_BYTES:
                raise ValueError("El conjunto excede el límite de imágenes preparadas.")
            cases.append(Case(row.label, image))
        return cases
    except ValidationError as exc:
        raise ValueError("Formato de manifiesto inválido.") from exc
    except (OSError, RuntimeError) as exc:
        raise ValueError("No se pudo abrir el conjunto privado.") from exc


class Arguments(argparse.Namespace):
    manifest: Path
    model: str
    max_requests: int
    input_usd_per_million: float
    output_usd_per_million: float


class ArgumentParser(argparse.ArgumentParser):
    def error(self, _message: str) -> Never:
        self.exit(2, "Argumentos inválidos. Consulta --help.\n")


def main(argv: list[str] | None = None) -> int:
    parser = ArgumentParser(
        description="Evaluación de pago con Gemini Flash e imágenes etiquetadas fuera de Git."
    )
    parser.add_argument("--manifest", type=Path, required=True, help="Manifiesto JSON privado.")
    parser.add_argument("--model", required=True, help="Identificador del modelo Gemini Flash.")
    parser.add_argument(
        "--max-requests", type=int, required=True, help="Tope explícito de solicitudes (1 a 100)."
    )
    parser.add_argument(
        "--input-usd-per-million",
        type=float,
        required=True,
        help="USD por millón de tokens de entrada.",
    )
    parser.add_argument(
        "--output-usd-per-million",
        type=float,
        required=True,
        help="USD por millón de tokens de respuesta y razonamiento.",
    )
    args = parser.parse_args(argv, namespace=Arguments())
    rates = (args.input_usd_per_million, args.output_usd_per_million)
    try:
        if not all(isfinite(rate) and 0 <= rate <= 1000 for rate in rates):
            raise ValueError("Las tarifas deben ser finitas y estar entre 0 y 1000 USD.")
        infer = GeminiVision(args.model, os.environ.get("GEMINI_API_KEY", ""))
        cases = load_cases(args.manifest, limit=args.max_requests)
    except ValueError as exc:
        parser.exit(2, f"{exc}\n")

    samples = []
    for case in cases:
        start = perf_counter()
        result = infer(case.image)
        samples.append(Observation(case.label, result, (perf_counter() - start) * 1000))
    report = summarize(samples, *rates)
    print(
        json.dumps(
            {
                "mode": "live",
                "model": args.model,
                "model_versions": sorted(
                    {sample.inference.model_version for sample in samples} - {None}
                ),
                "prompt_sha256": sha256(PROMPT.encode()).hexdigest(),
                "image_pipeline": f"exif-transpose-rgb-jpeg-{INPUT_AXIS}-q{JPEG_QUALITY}",
                "rates_usd_per_million": {"input": rates[0], "output": rates[1]},
                **report,
            },
            indent=2,
            allow_nan=False,
        )
    )
    return int(bool(report["failures"]))


if __name__ == "__main__":
    raise SystemExit(main())
