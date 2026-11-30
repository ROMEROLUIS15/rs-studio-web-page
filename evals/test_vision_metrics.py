import pytest

from evals.vision_gemini import Inference, Usage
from evals.vision_metrics import Observation, summarize

CLASSIC = "pestanas-clasicas"
HYBRID = "pestanas-hibridas"
VOLUME = "pestanas-volumen-ruso"


def test_report_calibrates_cutoff_and_keeps_abstentions_and_failures() -> None:
    samples = [
        Observation(CLASSIC, Inference(CLASSIC, 0.85, Usage(100, 20)), 10),
        Observation(HYBRID, Inference(VOLUME, 0.95, Usage(100, 30)), 20),
        Observation(VOLUME, Inference(VOLUME, 0.83), 30),
        Observation("abstain", Inference("abstain", 0.99), 40),
        Observation(HYBRID, Inference("failed", failure="provider_timeout"), 120),
    ]
    report = summarize(samples, 2.0, 10.0)
    matrix = report["confusion_matrix"]
    assert matrix[CLASSIC][CLASSIC] == matrix[HYBRID][VOLUME] == 1
    assert matrix["abstain"]["abstain"] == matrix[HYBRID]["failed"] == 1
    assert report["high_confidence"] == {
        "threshold": 0.85,
        "count": 2,
        "coverage": 0.4,
        "accuracy": 0.5,
        "mean_confidence": 0.9,
        "gap": 0.4,
    }
    assert report["expected_calibration_error"] == pytest.approx((0.32 + 0.95) / 3)
    assert report["latency_ms"] == {"p50": 30, "p95": 120, "count": 5}
    assert report["cost_usd_cents"] == {
        "mean_per_inference": pytest.approx(0.045),
        "known_total": pytest.approx(0.09),
        "known_count": 2,
        "unknown_count": 3,
    }
