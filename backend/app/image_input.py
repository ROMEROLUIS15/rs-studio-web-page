from base64 import b64decode
from binascii import Error
from io import BytesIO

from PIL import Image

MAX_IMAGE_BYTES = 4 * 1024 * 1024
MAX_IMAGE_AXIS = 4_096
MAX_IMAGE_PIXELS = 16_000_000
FORMATS = {"image/jpeg": "JPEG", "image/png": "PNG", "image/webp": "WEBP"}


def decode_image(value: str) -> bytes:
    declared_mime: str | None = None
    encoded = value
    if value.startswith("data:"):
        prefix, _, encoded = value.partition(",")
        declared_mime = prefix.removeprefix("data:").removesuffix(";base64")
        if declared_mime not in FORMATS or prefix != f"data:{declared_mime};base64":
            raise ValueError("Formato de imagen no admitido.")

    if len(encoded) > 4 * ((MAX_IMAGE_BYTES + 2) // 3):
        raise ValueError("La imagen excede el tamaño permitido.")

    try:
        image_bytes = b64decode(encoded, validate=True)
        if not image_bytes or len(image_bytes) > MAX_IMAGE_BYTES:
            raise ValueError("El tamaño de la imagen no es válido.")
        formats = list(FORMATS.values())
        with Image.open(BytesIO(image_bytes), formats=formats) as image:
            if image.format not in FORMATS.values() or (
                declared_mime is not None and image.format != FORMATS[declared_mime]
            ):
                raise ValueError("Formato de imagen no admitido.")
            width, height = image.size
            if (
                not 0 < width <= MAX_IMAGE_AXIS
                or not 0 < height <= MAX_IMAGE_AXIS
                or width * height > MAX_IMAGE_PIXELS
            ):
                raise ValueError("Las dimensiones de la imagen no son válidas.")
            image.verify()
        with Image.open(BytesIO(image_bytes), formats=formats) as image:
            image.load()
    except (Error, Image.DecompressionBombError, OSError, SyntaxError) as exc:
        raise ValueError("Imagen inválida o corrupta.") from exc
    return image_bytes
