from pydantic import BaseModel


class ClimateRisk(BaseModel):
    category: str
    level: str
    description: str


class RainfallForecast(BaseModel):
    month: str
    rainfall_mm: float


class TemperatureForecast(BaseModel):
    month: str
    temperature_c: float


class CropVulnerability(BaseModel):
    crop: str
    vulnerability: str
    reason: str


class ClimateAnalysisResponse(BaseModel):
    plot_id: int
    overall_risk: str

    climate_risks: list[ClimateRisk]
    rainfall_forecast: list[RainfallForecast]
    temperature_forecast: list[TemperatureForecast]
    crop_vulnerabilities: list[CropVulnerability]

    recommendations: list[str]