import sqlite3
from base64 import b64encode
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path
from threading import Event
from uuid import UUID, uuid4

from fastapi.testclient import TestClient
from PIL import Image

from backend.app.main import create_app, demo_recommendation
from backend.app.schemas import StyleAnalysisResponse, StyleGoal

PATH = "/api/analyze-style"


def photo(color: str = "white") -> str:
    data = BytesIO()
    Image.new("RGB", (3, 3), color).save(data, "PNG")
    return "data:image/png;base64," + b64encode(data.getvalue()).decode("ascii")


def key_header() -> dict[str, str]:
    return {"Idempotency-Key": str(uuid4())}


def test_camel_case_contract_and_normalized_replay_survive_restart(tmp_path: Path) -> None:
    db = tmp_path / "replay.sqlite3"
    key = key_header()
    image = photo()
    with TestClient(create_app(db_path=db)) as client:
        first = client.post(PATH, json={"imageBase64": image}, headers=key)
        assert first.status_code == 200
        assert first.headers["cache-control"] == "no-store"
        result = first.json()
        assert result["mode"] == "demo"
        assert UUID(result["referenceId"]).version == 4
        assert result["recommendedService"]["cronixName"]
        assert result["recommendedService"]["durationMin"] > 0
        assert result["recommendedService"]["basePriceUsd"] >= 0

    with TestClient(create_app(db_path=db)) as client:
        replay = client.post(
            PATH,
            json={"image_base64": image.partition(",")[2], "user_goal": "natural"},
            headers=key,
        )
    assert replay.status_code == first.status_code
    assert replay.content == first.content
    with sqlite3.connect(db) as connection:
        stored = "\n".join(connection.iterdump())
    assert image.partition(",")[2] not in stored


def test_key_conflict_preserves_original_result_and_namespace(tmp_path: Path) -> None:
    db = tmp_path / "conflict.sqlite3"
    key = key_header()
    data = {"imageBase64": photo()}
    with TestClient(create_app(db_path=db)) as client:
        first = client.post(PATH, json=data, headers=key)
        assert first.status_code == 200
        assert (
            client.post(PATH, json={**data, "userGoal": "evento"}, headers=key).status_code == 409
        )
        assert (
            client.post(PATH, json={"imageBase64": photo("blue")}, headers=key).status_code == 409
        )
        assert client.post(PATH, json=data, headers=key).content == first.content

    with TestClient(create_app(db_path=db, namespace="second-shop")) as client:
        other = client.post(PATH, json=data, headers=key)
        assert other.status_code == 200
        assert other.json()["referenceId"] != first.json()["referenceId"]


def test_concurrent_workers_execute_once(tmp_path: Path) -> None:
    db = tmp_path / "concurrent.sqlite3"
    started = Event()
    finish = Event()
    count = 0

    def recommendation(goal: StyleGoal) -> StyleAnalysisResponse:
        nonlocal count
        count += 1
        started.set()
        assert finish.wait(5)
        return demo_recommendation(goal)

    app_one = create_app(db_path=db, recommender=recommendation)
    app_two = create_app(db_path=db, recommender=recommendation)
    key = key_header()
    data = {"imageBase64": photo()}
    with (
        TestClient(app_one) as first_client,
        TestClient(app_two) as second_client,
        ThreadPoolExecutor(max_workers=1) as worker,
    ):
        result = worker.submit(first_client.post, PATH, json=data, headers=key)
        try:
            assert started.wait(5)
            pending = second_client.post(PATH, json=data, headers=key)
            assert pending.status_code == 409
            assert pending.headers["retry-after"] == "1"
        finally:
            finish.set()
        first = result.result(timeout=5)
        assert first.status_code == 200
        assert second_client.post(PATH, json=data, headers=key).content == first.content
    assert count == 1


def test_invalid_requests_do_not_reserve_keys_or_echo_input(tmp_path: Path) -> None:
    with TestClient(create_app(db_path=tmp_path / "validation.sqlite3")) as client:
        key = key_header()
        assert client.post(PATH, json={"imageBase64": photo()}).status_code == 400
        invalid = client.post(PATH, json={"imageBase64": "private-invalid-data"}, headers=key)
        assert invalid.status_code == 400
        assert "private-invalid-data" not in invalid.text
        invalid_goal = client.post(
            PATH, json={"imageBase64": photo(), "userGoal": "private-invalid-goal"}, headers=key
        )
        assert invalid_goal.status_code == 422
        assert "private-invalid-goal" not in invalid_goal.text
        assert client.post(PATH, json={"imageBase64": photo()}, headers=key).status_code == 200


def test_truncated_jpeg_is_rejected_without_reserving_the_key(tmp_path: Path) -> None:
    data = BytesIO()
    Image.new("RGB", (512, 512), "navy").save(data, "JPEG")
    image = data.getvalue()
    truncated = b64encode(image[: len(image) // 2]).decode("ascii")
    complete = b64encode(image).decode("ascii")
    key = key_header()

    with TestClient(create_app(db_path=tmp_path / "truncated.sqlite3")) as client:
        assert client.post(PATH, json={"imageBase64": truncated}, headers=key).status_code == 400
        assert client.post(PATH, json={"imageBase64": complete}, headers=key).status_code == 200


def test_api_headers_cors_and_stream_body_limit(tmp_path: Path) -> None:
    origin = "https://studio.example"
    headers = {
        "Origin": origin,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "Content-Type, Idempotency-Key",
    }
    with TestClient(
        create_app(db_path=tmp_path / "headers.sqlite3", allowed_origins=(origin,))
    ) as client:
        response = client.options(PATH, headers=headers)
        assert response.status_code == 200
        assert response.headers["access-control-allow-origin"] == origin
        assert "access-control-allow-credentials" not in response.headers
        denied = client.options(PATH, headers={**headers, "Origin": "https://other.example"})
        assert denied.status_code == 400
        assert "access-control-allow-origin" not in denied.headers
        for url in ("/health", "/not-found"):
            response = client.get(url)
            assert response.headers["x-content-type-options"] == "nosniff"
            assert "frame-ancestors 'none'" in response.headers["content-security-policy"]
            assert response.headers["cache-control"] == "no-store"
        response = client.post(
            PATH,
            content=iter([b"x" * 1024 * 1024] * 8),
            headers={"Content-Type": "application/json", **key_header()},
        )
        assert response.status_code == 413
        assert response.headers["cache-control"] == "no-store"
