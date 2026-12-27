from fastapi import APIRouter

from app.schemas.simulation import (
    ClimateSimulationInput,
    ClimateSimulationResponse,
)

from app.services.simulation_service import (
    run_climate_simulation,
)


router = APIRouter(
    prefix="/api/simulation",
    tags=["Climate Simulation"],
)


@router.post(
    "/what-if",
    response_model=ClimateSimulationResponse,
)
def simulate_climate(
    inputs: ClimateSimulationInput,
):
    return run_climate_simulation(inputs)