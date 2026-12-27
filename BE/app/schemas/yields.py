from pydantic import BaseModel


class YieldPredictionInput(BaseModel):
    plot_id: int
    crop: str

    temperature_c: float
    humidity_percent: float
    rainfall_mm: float

    soil_ph: float
    nitrogen_kg_ha: float
    phosphorus_kg_ha: float
    potassium_kg_ha: float


class YieldPrediction(BaseModel):
    p10_t_ha: float
    p50_t_ha: float
    p90_t_ha: float


class FeatureImportance(BaseModel):
    feature: str
    importance_percent: float


class YieldScenario(BaseModel):
    name: str
    yield_t_ha: float
    change_percent: float


class YieldPredictionResponse(BaseModel):
    plot_id: int
    crop: str

    predicted_yield_t_ha: float
    predicted_total_tons: float

    model_name: str
    model_version: str
    model_r2: float
    prediction_uncertainty_t_ha: float

    prediction_range: YieldPrediction

    feature_importance: list[FeatureImportance]

    scenarios: list[YieldScenario]

    optimization_recommendations: list[str]