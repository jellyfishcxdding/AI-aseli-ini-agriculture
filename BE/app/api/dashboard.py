from fastapi import APIRouter, HTTPException

from app.schemas.dashboard import DashboardOverview
from app.services.dashboard_service import get_dashboard_overview


router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"],
)


@router.get("/overview", response_model=DashboardOverview)
def dashboard_overview(plot_id: int = 12):
    try:
        return get_dashboard_overview(plot_id)
    except ValueError as error:
        raise HTTPException(
            status_code=404,
            detail=str(error),
        )