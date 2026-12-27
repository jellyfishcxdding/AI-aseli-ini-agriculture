from fastapi import APIRouter

from app.schemas.climate import ClimateAnalysisResponse
from app.services.climate_service import get_climate_analysis


router = APIRouter(
    prefix="/api/climate",
    tags=["Climate Analysis"],
)


@router.get(
    "/analysis/{plot_id}",
    response_model=ClimateAnalysisResponse,
)
def analyze_climate(plot_id: int):
    return get_climate_analysis(plot_id)