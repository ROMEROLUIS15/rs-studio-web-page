from collections import Counter
from dataclasses import dataclass
from math import ceil
from statistics import fmean
from typing import TypedDict

from evals.vision_gemini import ABSTAIN, FAILED, LABELS, Inference

THRESHOLD = 0.85
BIN_COUNT = 10


@dataclass(frozen=True)
class Observation:
    expected: str
    inference: Inference
    latency_ms: float


class Calibration(TypedDict):
    count: int
    accuracy: float | None
    mean_confidence: float | None
    gap: float | None


class HighConfidence(Calibration):
    threshold: float
    coverage: float


class CalibrationBin(Calibration):
    min: float
    max: float


class Report(TypedDict):
    count: int
    failures: dict[str, int]
    abstentions: int
    confusion_matrix: dict[str, dict[str, int]]
    high_confidence: HighConfidence
    calibration_bins: list[CalibrationBin]
    expected_calibration_error: float | None
    latency_ms: dict[str, float | int]
    cost_usd_cents: dict[str, float | int | None]


def calibrate(scores: list[tuple[float, bool]]) -> Calibration:
    if not scores:
        return {"count": 0, "accuracy": None, "mean_confidence": None, "gap": None}
    confidence = fmean(score for score, _ in scores)
    accuracy = fmean(correct for _, correct in scores)
    return {
        "count": len(scores),
        "accuracy": round(accuracy, 8),
        "mean_confidence": round(confidence, 8),
        "gap": round(confidence - accuracy, 8),
    }


def summarize(samples: list[Observation], input_rate: float, output_rate: float) -> Report:
    matrix = {expected: dict.fromkeys((*LABELS, FAILED), 0) for expected in LABELS}
    failures: Counter[str] = Counter()
    scores: list[tuple[float, bool]] = []
    costs = []
    for sample in samples:
        inference = sample.inference
        matrix[sample.expected][inference.label] += 1
        if inference.failure is not None:
            failures[inference.failure] += 1
        if inference.confidence is not None and inference.label not in (ABSTAIN, FAILED):
            scores.append((inference.confidence, inference.label == sample.expected))
        if inference.usage is not None:
            costs.append(
                (
                    inference.usage.input_tokens * input_rate
                    + inference.usage.output_tokens * output_rate
                )
                / 10_000
            )

    bins: list[list[tuple[float, bool]]] = [[] for _ in range(BIN_COUNT)]
    for score, correct in scores:
        bins[min(int(score * BIN_COUNT), BIN_COUNT - 1)].append((score, correct))
    calibration_bins: list[CalibrationBin] = []
    ece_sum = 0.0
    for index, bucket in enumerate(bins):
        calibrated = calibrate(bucket)
        gap = calibrated["gap"]
        if gap is not None:
            ece_sum += abs(gap) * len(bucket)
        calibration_bins.append(
            {"min": index / BIN_COUNT, "max": (index + 1) / BIN_COUNT, **calibrated}
        )
    high = [(score, correct) for score, correct in scores if score >= THRESHOLD]
    latency = sorted(sample.latency_ms for sample in samples)
    count = len(samples)
    return {
        "count": count,
        "failures": dict(failures),
        "abstentions": sum(row[ABSTAIN] for row in matrix.values()),
        "confusion_matrix": matrix,
        "high_confidence": {
            "threshold": THRESHOLD,
            "coverage": len(high) / count,
            **calibrate(high),
        },
        "calibration_bins": calibration_bins,
        "expected_calibration_error": ece_sum / len(scores) if scores else None,
        "latency_ms": {
            "p50": round(latency[ceil(count * 0.50) - 1], 2),
            "p95": round(latency[ceil(count * 0.95) - 1], 2),
            "count": count,
        },
        "cost_usd_cents": {
            "mean_per_inference": fmean(costs) if costs else None,
            "known_total": sum(costs) if costs else None,
            "known_count": len(costs),
            "unknown_count": count - len(costs),
        },
    }
