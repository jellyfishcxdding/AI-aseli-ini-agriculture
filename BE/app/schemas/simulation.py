from pydantic import BaseModel


class ClimateSimulationInput(BaseModel):
    crop: str
    plot_id: int
    temperature_change_c: float
    rainfall_change_percent: float
    humidity_change_percent: float


class ClimateSimulationResponse(BaseModel):
    crop: str
    plot_id: int

    baseline_temperature_c: float
    scenario_temperature_c: float

    baseline_rainfall_mm: float
    scenario_rainfall_mm: float

    baseline_humidity_percent: float
    scenario_humidity_percent: float

    stress_level: str
    estimated_yield_impact_percent: float

    sensitivity_points: list[str]
    adaptations: list[str]