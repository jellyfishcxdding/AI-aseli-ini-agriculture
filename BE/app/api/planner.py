from fastapi import APIRouter

from app.schemas.planner import PlannerResponse
from app.services.planner_service import get_planner_data


router = APIRouter(
    prefix="/api/planner",
    tags=["Planting Planner"],
)


@router.get(
    "/overview",
    response_model=PlannerResponse,
)
def get_planner_overview():
    return get_planner_data()