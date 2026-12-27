from pydantic import BaseModel


class WeatherData(BaseModel):
    temperature_c: float
    humidity_percent: float
    rainfall_28_day_mm: float
    rainfall_baseline_mm: float


class PlotData(BaseModel):
    id: int
    name: str
    area_ha: float
    soil_type: str
    soil_ph: float
    nitrogen_kg_ha: float
    phosphorus_kg_ha: float
    potassium_kg_ha: float
    soil_moisture_percent: float
    current_crop: str
    crop_variety: str


class FarmData(BaseModel):
    id: str
    name: str
    operator: str
    zone: str
    region: str
    units: str


class DashboardOverview(BaseModel):
    farm: FarmData
    plot: PlotData
    weather: WeatherData