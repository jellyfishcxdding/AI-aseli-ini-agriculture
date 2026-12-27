from fastapi import APIRouter

from app.schemas.crop import (
    CropComparisonInput,
    CropComparisonResponse,
    CropRecommendationInput,
    CropRecommendationResponse,
)

from app.services.crop_service import (
    compare_crops,
    get_crop_recommendations,
)


router = APIRouter(
    prefix="/api/crops",
    tags=["Crop Recommendation"],
)


@router.post(
    "/recommend",
    response_model=CropRecommendationResponse,
)
def recommend_crops(inputs: CropRecommendationInput):
    return get_crop_recommendations(inputs)


@router.post(
    "/compare",
    response_model=CropComparisonResponse,
)
def compare_crop_options(inputs: CropComparisonInput):
    return compare_crops(inputs)