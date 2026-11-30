import json
from base64 import b64encode
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from uuid import UUID, uuid4

import pytest
from fastapi.testclient import TestClient
from PIL import Image

from backend.app.main import create_app
from backend.app.schemas import StyleAnalysisResponse, StyleGoal

PATH = "/api/analyze-style"


def sample_photo() -> str:
    buffer = BytesIO()
    Image.new("RGB", (3, 3), "white").save(buffer, "PNG")
    return b64encode(buffer.getvalue()).decode("ascii")


def test_json_logs_correlate_demo_and_replay_without_raw_input(
    tmp_path: Path, capfd: pytest.CaptureFixture[str]
) -> None:
    key = str(uuid4())
    photo = sample_photo()
    headers = {"Idempotency-Key": key, "X-Request-ID": "private-untrusted-id"}
    with TestClient(create_app(db_path=tmp_path / "telemetry.sqlite3")) as client:
        first = client.post(PATH + "?q=private-query", json={"imageBase64": photo}, headers=headers)
        replay = client.post(PATH, json={"imageBase64": photo}, headers=headers)
    assert first.status_code == replay.status_code == 200
    assert first.content == replay.content
    request_ids = [response.headers["x-request-id"] for response in (first, replay)]
    assert len(set(request_ids)) == 2
    assert all(UUID(request_id).version == 4 for request_id in request_ids)

    logged = capfd.readouterr().err
    events = [json.loads(line) for line in logged.splitlines()]
    assert [event["request_id"] for event in events] == request_ids
    assert [event["outcome"] for event in events] == ["demo", "replay"]
    for event in events:
        assert event["status_code"] == 200
        assert event["idempotency_key"] == sha256(key.encode()).hexdigest()
        assert event["tokens_consumed"] == 0
        assert event["latency_ms"] >= 0
    assert all(
        value not in logged for value in (key, photo, "private-untrusted-id", "private-query")
    )


def test_json_logs_cover_early_rejection_and_internal_error(
    tmp_path: Path, capfd: pytest.CaptureFixture[str]
) -> None:
    def broken_recommendation(_: StyleGoal) -> StyleAnalysisResponse:
        raise RuntimeError("private-error-details")

    app = create_app(db_path=tmp_path / "errors.sqlite3", recommender=broken_recommendation)
    with TestClient(app, raise_server_exceptions=False) as client:
        rejected = client.post(
            PATH,
            content=b"private-photo-body",
            headers={
                "Content-Type": "application/json",
                "Content-Length": str(10 * 1024 * 1024),
                "Idempotency-Key": "private-invalid-key",
            },
        )
        invalid = client.post(PATH, json={})
        failed = client.post(
            PATH, json={"imageBase64": sample_photo()}, headers={"Idempotency-Key": str(uuid4())}
        )
    responses = (rejected, invalid, failed)
    assert [response.status_code for response in responses] == [413, 422, 500]
    assert all(response.headers["cache-control"] == "no-store" for response in responses)
    assert "private-error-details" not in failed.text
    logged = capfd.readouterr().err
    events = [json.loads(line) for line in logged.splitlines()]
    assert [event["request_id"] for event in events] == [
        r.headers["x-request-id"] for r in responses
    ]
    assert [event["status_code"] for event in events] == [413, 422, 500]
    assert [event["outcome"] for event in events] == ["rejected", "rejected", "error"]
    assert events[0]["idempotency_key"] is None
    assert all(event["tokens_consumed"] == 0 for event in events)
    assert "private-" not in logged
