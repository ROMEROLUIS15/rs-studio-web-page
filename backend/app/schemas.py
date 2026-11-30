from typing import Literal

from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

type StyleGoal = Literal["natural", "dramatico", "diario", "evento"]


class APIModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        validate_by_alias=True,
        validate_by_name=True,
        extra="forbid",
        strict=True,
    )


class CatalogService(APIModel):
    id: str
    name: str
    category: Literal["pestanas", "cejas", "unas"]
    cronix_name: str
    description: str
    base_price_usd: float
    duration_min: int
    features: list[str]
    image: str
    tags: list[str]


class AnalyzeStyleRequest(APIModel):
    image_base64: str = Field(..., description="Imagen en formato base64 o data URL")
    user_goal: StyleGoal | None = "natural"


class MatchedGalleryItem(APIModel):
    url: str
    title: str


class StyleAnalysisResponse(APIModel):
    mode: Literal["demo"]
    status: Literal["success", "ambiguous", "rejected"]
    confidence: float = Field(..., ge=0.0, le=1.0)
    detected_style: str
    category: Literal["pestanas", "cejas", "unas"]
    recommended_service: CatalogService
    alternative_services: list[CatalogService] = Field(default_factory=list)
    reasoning: str
    prep_tips: str
    reference_id: str
    matched_gallery_images: list[MatchedGalleryItem] = Field(default_factory=list)
