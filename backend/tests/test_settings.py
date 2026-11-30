import subprocess
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from backend.app.main import create_app

ROOT = Path(__file__).resolve().parents[2]


def boot(cwd: Path, config: dict[str, str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(  # noqa: S603
        [sys.executable, "-c", "from backend.app.main import app; print(app.version)"],
        cwd=cwd,
        env={"PYTHONPATH": str(ROOT), "PYTHONDONTWRITEBYTECODE": "1", **config},
        capture_output=True,
        text=True,
        check=False,
        timeout=8,
    )


def test_development_imports_without_environment(tmp_path: Path) -> None:
    result = boot(tmp_path, {})
    assert result.returncode == 0
    assert result.stdout.strip()
    assert result.stderr == ""
    assert not list(tmp_path.iterdir())


def test_unusable_database_fails_during_startup_without_path(tmp_path: Path) -> None:
    parent = tmp_path / "private-storage"
    parent.touch()
    with (
        pytest.raises(RuntimeError, match="No se pudo inicializar la persistencia") as error,
        TestClient(create_app(db_path=parent / "operations.sqlite3")),
    ):
        pytest.fail("El servidor aceptó una ruta sin persistencia disponible.")
    assert "private-storage" not in str(error.value)


def test_production_reads_dotenv_and_environment_overrides_it(tmp_path: Path) -> None:
    (tmp_path / ".env").write_text(
        "RS_STUDIO_ENVIRONMENT=production\n"
        "RS_STUDIO_NAMESPACE=studio-example\n"
        f"RS_STUDIO_IDEMPOTENCY_DB={tmp_path / 'operations.sqlite3'}\n"
        "RS_STUDIO_ALLOWED_ORIGINS=https://one.example, https://two.example:6443\n",
        encoding="utf-8",
    )
    assert boot(tmp_path, {}).returncode == 0
    override = boot(tmp_path, {"RS_STUDIO_IDEMPOTENCY_DB": "relative.sqlite3"})
    assert override.returncode != 0
    assert "RS_STUDIO_IDEMPOTENCY_DB" in override.stderr
    assert "relative.sqlite3" not in override.stderr


@pytest.mark.parametrize(
    ("config", "variables", "private_value"),
    [
        ({"RS_STUDIO_ENVIRONMENT": "private-mode"}, ("RS_STUDIO_ENVIRONMENT",), "private-mode"),
        (
            {"RS_STUDIO_ENVIRONMENT": "production"},
            ("RS_STUDIO_NAMESPACE", "RS_STUDIO_IDEMPOTENCY_DB"),
            "",
        ),
        (
            {"RS_STUDIO_NAMESPACE": "private namespace"},
            ("RS_STUDIO_NAMESPACE",),
            "private namespace",
        ),
        (
            {"RS_STUDIO_ALLOWED_ORIGINS": "https://private-login:private-value@example.org"},
            ("RS_STUDIO_ALLOWED_ORIGINS",),
            "private-value",
        ),
        (
            {"RS_STUDIO_ALLOWED_ORIGINS": "https://example.org:private-port"},
            ("RS_STUDIO_ALLOWED_ORIGINS",),
            "private-port",
        ),
    ],
)
def test_invalid_configuration_fails_on_import_without_echoing_values(
    tmp_path: Path, config: dict[str, str], variables: tuple[str, ...], private_value: str
) -> None:
    result = boot(tmp_path, config)
    assert result.returncode != 0
    assert result.stdout == ""
    assert all(variable in result.stderr for variable in variables)
    if private_value:
        assert private_value not in result.stderr
    assert not list(tmp_path.iterdir())
