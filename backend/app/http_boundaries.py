from collections.abc import Mapping

from fastapi import HTTPException
from starlette.datastructures import Headers, MutableHeaders
from starlette.responses import JSONResponse
from starlette.types import ASGIApp, Message, Receive, Scope, Send

ANALYZE_STYLE_PATH = "/api/analyze-style"
MAX_BODY_BYTES = 6 * 1024 * 1024
SECURITY_HEADERS: Mapping[str, str] = {
    "Cache-Control": "no-store",
    "Content-Security-Policy": "default-src 'none'; base-uri 'none'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
}


def security_headers(scheme: str) -> dict[str, str]:
    headers = dict(SECURITY_HEADERS)
    if scheme == "https":
        headers["Strict-Transport-Security"] = "max-age=31536000"
    return headers


class APIHeadersMiddleware:
    def __init__(self, app: ASGIApp) -> None:
        self.app = app

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return
        headers = security_headers(scope["scheme"])

        async def send_with_headers(message: Message) -> None:
            if message["type"] == "http.response.start":
                response_headers = MutableHeaders(scope=message)
                response_headers.update(headers)
            await send(message)

        await self.app(scope, receive, send_with_headers)


class LimitedImageBodyMiddleware:
    def __init__(self, app: ASGIApp) -> None:
        self.app = app

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if (
            scope["type"] != "http"
            or scope["method"] != "POST"
            or scope["path"].rstrip("/") != ANALYZE_STYLE_PATH
        ):
            await self.app(scope, receive, send)
            return

        headers = Headers(scope=scope)
        content_type = headers.get("content-type", "").partition(";")[0].strip().lower()
        if content_type != "application/json" and not (
            content_type.startswith("application/") and content_type.endswith("+json")
        ):
            await JSONResponse({"detail": "Se requiere un cuerpo JSON."}, status_code=415)(
                scope, receive, send
            )
            return
        length = headers.get("content-length")
        if length is not None:
            if not length.isascii() or not length.isdecimal():
                await JSONResponse({"detail": "Content-Length inválido."}, status_code=400)(
                    scope, receive, send
                )
                return
            significant_length = length.lstrip("0") or "0"
            if len(significant_length) > 7 or int(significant_length) > MAX_BODY_BYTES:
                await JSONResponse(
                    {"detail": "El cuerpo supera el tamaño permitido."}, status_code=413
                )(scope, receive, send)
                return

        received = 0

        async def capped_receive() -> Message:
            nonlocal received
            message = await receive()
            if message["type"] == "http.request":
                received += len(message.get("body", b""))
                if received > MAX_BODY_BYTES:
                    raise HTTPException(
                        status_code=413, detail="El cuerpo supera el tamaño permitido."
                    )
            return message

        await self.app(scope, capped_receive, send)
