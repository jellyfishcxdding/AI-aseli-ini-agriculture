from pydantic import BaseModel


class PlantingTask(BaseModel):
    id: int
    title: str
    plot_id: int
    crop: str
    start_date: str
    end_date: str
    status: str
    priority: str


class PlantingWindow(BaseModel):
    plot_id: int
    crop: str
    start_date: str
    end_date: str
    suitability: str


class InputAllocation(BaseModel):
    input_name: str
    quantity: float
    unit: str
    plot_id: int
    crop: str


class PlannerResponse(BaseModel):
    active_sowing_window: str
    active_area_ha: float
    soil_readiness_score: float
    frost_free_days: int

    tasks: list[PlantingTask]
    planting_windows: list[PlantingWindow]
    input_allocations: list[InputAllocation]