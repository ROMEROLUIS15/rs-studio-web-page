import json

from evals.vision_gemini import GeminiVision, Inference, Usage

HYBRID = "pestanas-hibridas"


def test_gemini_transports_image_and_counts_thought_tokens() -> None:
    def transport(model: str, key: str, body: bytes) -> bytes:
        assert model == "gemini-3.5-flash"
        assert key == "test-key"
        request = json.loads(body)
        assert request["contents"][0]["parts"][1]["inlineData"] == {
            "mimeType": "image/jpeg",
            "data": "AQID",
        }
        assert request["generationConfig"]["responseMimeType"] == "application/json"
        return json.dumps(
            {
                "modelVersion": "gemini-3.5-flash-001",
                "candidates": [
                    {
                        "finishReason": "STOP",
                        "content": {
                            "parts": [
                                {"text": "Hidden reasoning", "thought": True},
                                {"text": json.dumps({"label": HYBRID, "confidence": 0.85})},
                            ],
                        },
                    }
                ],
                "usageMetadata": {
                    "promptTokenCount": 100,
                    "candidatesTokenCount": 20,
                    "thoughtsTokenCount": 30,
                    "totalTokenCount": 150,
                },
            }
        ).encode()

    result = GeminiVision("gemini-3.5-flash", "test-key", transport)(b"\x01\x02\x03")
    assert result == Inference(HYBRID, 0.85, Usage(100, 50), "gemini-3.5-flash-001")


def test_invalid_model_output_is_counted_without_losing_usage() -> None:
    def transport(_model: str, _key: str, _body: bytes) -> bytes:
        return (
            b'{"candidates":[{"finishReason":"MAX_TOKENS"}],'
            b'"usageMetadata":{"promptTokenCount":20,"candidatesTokenCount":4,"totalTokenCount":24}}'
        )

    result = GeminiVision("gemini-3.5-flash", "test-key", transport)(b"image")
    assert result == Inference("failed", usage=Usage(20, 4), failure="invalid_response")
