import json
from io import BytesIO
from pathlib import Path

import pytest
from PIL import Image

from evals import vision_benchmark
from evals.vision_benchmark import load_cases
from evals.vision_gemini import GeminiVision

CLASSIC = "pestanas-clasicas"
HYBRID = "pestanas-hibridas"


def test_manifest_enforces_private_paths_cap_and_image_validation(tmp_path: Path) -> None:
    worktree = tmp_path / "worktree"
    worktree.mkdir()
    private = tmp_path / "evaluation"
    private.mkdir()
    manifest = private / "labels.json"
    manifest.write_text(json.dumps([{"image": "fixture.jpg", "label": CLASSIC}]))
    image = private / "fixture.jpg"
    image.write_bytes(b"invalid")
    with pytest.raises(ValueError, match="inválida"):
        load_cases(manifest, limit=1, worktree=worktree)

    marker = b"fixture-metadato-privado"
    Image.new("RGB", (16, 10)).save(image, comment=marker)
    assert marker in image.read_bytes()
    (case,) = load_cases(manifest, limit=1, worktree=worktree)
    assert case.label == CLASSIC
    assert marker not in case.image
    with Image.open(BytesIO(case.image)) as clean:
        assert clean.format == "JPEG"

    local = worktree / "local.jpg"
    local.write_bytes(image.read_bytes())
    image.unlink()
    image.symlink_to(local)
    with pytest.raises(ValueError, match="conjunto privado"):
        load_cases(manifest, limit=1, worktree=worktree)

    manifest.write_text(
        json.dumps(
            [{"image": "fixture.jpg", "label": CLASSIC}, {"image": "b.png", "label": HYBRID}]
        )
    )
    with pytest.raises(ValueError, match="límite"):
        load_cases(manifest, limit=1, worktree=worktree)


def test_live_cli_preflights_the_entire_set_and_reports_only_aggregates(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    manifest = tmp_path / "private-manifest.json"
    first = {"image": "private-image.png", "label": CLASSIC}
    path = tmp_path / first["image"]
    Image.new("RGB", (16, 10)).save(path)
    calls: list[bytes] = []

    def transport(_model: str, _key: str, body: bytes) -> bytes:
        calls.append(body)
        return (
            b'{"candidates":[{"finishReason":"STOP","content":{"parts":['
            b'{"text":"{\\"label\\":\\"pestanas-clasicas\\",\\"confidence\\":0.9}"}]}}],'
            b'"usageMetadata":{"promptTokenCount":20,"candidatesTokenCount":4,"totalTokenCount":24}}'
        )

    def mock_provider(model: str, key: str) -> GeminiVision:
        return GeminiVision(model, key, transport)

    monkeypatch.setenv("GEMINI_API_KEY", "test-key")
    monkeypatch.setattr(vision_benchmark, "GeminiVision", mock_provider)
    args = [
        "--manifest",
        str(manifest),
        "--model",
        "gemini-3.5-flash",
        "--max-requests",
        "2",
        "--input-usd-per-million",
        "1",
        "--output-usd-per-million",
        "2",
    ]
    manifest.write_text(json.dumps([first, {"image": "missing-private.png", "label": HYBRID}]))
    with pytest.raises(SystemExit) as error:
        vision_benchmark.main(args)
    assert error.value.code == 2
    assert calls == []
    capture = capsys.readouterr()
    assert capture.out == ""
    assert "missing-private.png" not in capture.err
    assert "No se pudo abrir el conjunto privado" in capture.err

    manifest.write_text(json.dumps([first]))
    assert vision_benchmark.main(args) == 0
    assert len(calls) == 1
    capture = capsys.readouterr()
    assert "private-" not in capture.out
    assert "test-key" not in capture.out
    assert first["image"].encode() not in calls[0]
    report = json.loads(capture.out)
    assert report["mode"] == "live"
    assert report["confusion_matrix"][CLASSIC][CLASSIC] == 1
    assert report["cost_usd_cents"]["mean_per_inference"] == pytest.approx(0.0028)
