from pydantic import BaseModel


class CropRange(BaseModel):
    min: float
    max: float


class CropData(BaseModel):
    id: str
    name: str
    variety: str
    scientific_name: str
    water_requirement: str

    optimal_ph: CropRange
    optimal_temperature_c: CropRange
    optimal_humidity_percent: CropRange

    seasonal_water_demand_mm: float
    nitrogen_requirement_kg_ha: float

    days_to_maturity: CropRange
    heat_stress_threshold_c: float

    description: str
    risk: str

    estimated_yield_t_ha: float
    estimated_margin_usd_ha: float


class CropRecommendationInput(BaseModel):
    nitrogen_kg_ha: float
    phosphorus_kg_ha: float
    potassium_kg_ha: float
    soil_ph: float
    temperature_c: float
    humidity_percent: float
    rainfall_mm: float


class CropRecommendation(BaseModel):
    crop: CropData
    match_percentage: float
    reasoning: list[str]


class CropRecommendationResponse(BaseModel):
    recommendations: list[CropRecommendation]

class CropComparisonInput(BaseModel):
    crops: list[str]
    plot_id: int
    temperature_c: float
    humidity_percent: float
    rainfall_mm: float
    soil_ph: float
    nitrogen_kg_ha: float
    phosphorus_kg_ha: float
    potassium_kg_ha: float


class CropComparison(BaseModel):
    crop: CropData
    suitability_percentage: float
    strengths: list[str]
    weaknesses: list[str]


class CropComparisonResponse(BaseModel):
    plot_id: int
    comparisons: list[CropComparison]