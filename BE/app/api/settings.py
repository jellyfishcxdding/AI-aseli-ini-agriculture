from fastapi import APIRouter

from app.schemas.settings import SettingsResponse
from app.services.settings_service import get_settings


router = APIRouter(
    prefix="/api/settings",
    tags=["Settings"],
)


@router.get(
    "",
    response_model=SettingsResponse,
)
def read_settings():
    return get_settings()