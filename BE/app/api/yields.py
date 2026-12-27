from fastapi import APIRouter

from app.schemas.yields import (
    YieldPredictionInput,
    YieldPredictionResponse,
)

from app.services.yield_service import (
    predict_yield,
)


router = APIRouter(
    prefix="/api/yield",
    tags=["Yield Prediction"],
)


@router.post(
    "/predict",
    response_model=YieldPredictionResponse,
)
def predict_crop_yield(
    inputs: YieldPredictionInput,
):
    return predict_yield(inputs)