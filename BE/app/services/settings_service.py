from app.schemas.settings import (
    AlertThresholds,
    FarmSettings,
    SettingsResponse,
    TelemetrySettings,
)


def get_settings() -> SettingsResponse:
    farm = FarmSettings(
        farm_name="AgriSense Demonstration Farm",
        region="Central Java",
        total_area_ha=68.5,
        timezone="Asia/Jakarta",
    )

    telemetry = TelemetrySettings(
        temperature_enabled=True,
        humidity_enabled=True,
        rainfall_enabled=True,
        soil_ph_enabled=True,
    )

    alerts = AlertThresholds(
        high_temperature_c=34.0,
        low_rainfall_mm=700.0,
        low_humidity_percent=45.0,
        soil_ph_min=5.8,
        soil_ph_max=7.2,
    )

    return SettingsResponse(
        farm=farm,
        telemetry=telemetry,
        alerts=alerts,
    )