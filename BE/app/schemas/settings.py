from pydantic import BaseModel


class FarmSettings(BaseModel):
    farm_name: str
    region: str
    total_area_ha: float
    timezone: str


class TelemetrySettings(BaseModel):
    temperature_enabled: bool
    humidity_enabled: bool
    rainfall_enabled: bool
    soil_ph_enabled: bool


class AlertThresholds(BaseModel):
    high_temperature_c: float
    low_rainfall_mm: float
    low_humidity_percent: float
    soil_ph_min: float
    soil_ph_max: float


class SettingsResponse(BaseModel):
    farm: FarmSettings
    telemetry: TelemetrySettings
    alerts: AlertThresholds