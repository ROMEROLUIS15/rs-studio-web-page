from collections.abc import Iterable
from pathlib import Path
from typing import Annotated, Literal, Self
from urllib.parse import urlsplit

from pydantic import Field, ValidationInfo, field_validator, model_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

DEFAULT_DB = Path(__file__).resolve().parents[1] / ".runtime" / "idempotency.sqlite3"
DEFAULT_NAMESPACE = "rs-studio"
ORIGINS_ERROR = "RS_STUDIO_ALLOWED_ORIGINS debe contener orígenes HTTP explícitos."


def normalize_origins(origins: Iterable[str]) -> list[str]:
    allowed = []
    for origin in origins:
        try:
            parts = urlsplit(origin)
            valid_port = parts.port != 0
        except ValueError:
            raise ValueError(ORIGINS_ERROR) from None
        if (
            parts.scheme not in ("https", "http")
            or not parts.hostname
            or parts.username is not None
            or parts.password is not None
            or parts.path
            or not valid_port
            or parts.netloc.endswith(":")
            or any(character in origin for character in ("*", "\\", "%", "?", "#"))
            or any(character.isspace() or ord(character) < 32 for character in origin)
        ):
            raise ValueError(ORIGINS_ERROR)
        allowed.append(origin)
    return allowed


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore", hide_input_in_errors=True
    )

    environment: Literal["development", "production"] = Field(
        "development", validation_alias="RS_STUDIO_ENVIRONMENT"
    )
    namespace: Annotated[str, Field(pattern=r"^[a-z0-9][a-z0-9-]{0,62}$")] | None = Field(
        None, validation_alias="RS_STUDIO_NAMESPACE"
    )
    idempotency_db: Path | None = Field(None, validation_alias="RS_STUDIO_IDEMPOTENCY_DB")
    allowed_origins: Annotated[tuple[str, ...], NoDecode] = Field(
        (), validation_alias="RS_STUDIO_ALLOWED_ORIGINS"
    )

    @field_validator("idempotency_db")
    @classmethod
    def validate_db(cls, path: Path | None, info: ValidationInfo) -> Path | None:
        if path is not None:
            if not path.name or path.name in ("..", ":memory:") or "\0" in str(path):
                raise ValueError("La ruta de persistencia debe identificar un archivo.")
            if info.data.get("environment") == "production" and not path.is_absolute():
                raise ValueError("La ruta de persistencia debe ser absoluta en producción.")
        return path

    @field_validator("allowed_origins", mode="before")
    @classmethod
    def split_origins(cls, value: object) -> object:
        if isinstance(value, str):
            return tuple(origin for item in value.split(",") if (origin := item.strip()))
        return value

    @field_validator("allowed_origins")
    @classmethod
    def validate_origins(cls, origins: tuple[str, ...]) -> tuple[str, ...]:
        return tuple(normalize_origins(origins))

    @model_validator(mode="after")
    def require_production_settings(self) -> Self:
        if self.environment != "production":
            return self
        missing = [
            variable
            for variable, value in (
                ("RS_STUDIO_NAMESPACE", self.namespace),
                ("RS_STUDIO_IDEMPOTENCY_DB", self.idempotency_db),
            )
            if value is None
        ]
        if missing:
            raise ValueError(f"Variables requeridas en producción: {', '.join(missing)}.")
        return self
