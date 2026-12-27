from app.schemas.simulation import (
    ClimateSimulationInput,
    ClimateSimulationResponse,
)


# Prototype baseline climate data for the demonstration farm.
BASELINE_DATA = {
    12: {
        "temperature_c": 24.5,
        "rainfall_mm": 1100.0,
        "humidity_percent": 68.0,
    },
    8: {
        "temperature_c": 24.2,
        "rainfall_mm": 1080.0,
        "humidity_percent": 66.0,
    },
    15: {
        "temperature_c": 25.0,
        "rainfall_mm": 1150.0,
        "humidity_percent": 69.0,
    },
}


def calculate_stress_level(
    temperature_c: float,
    rainfall_mm: float,
    humidity_percent: float,
) -> str:
    stress_score = 0

    if temperature_c >= 32:
        stress_score += 2
    elif temperature_c >= 29:
        stress_score += 1

    if rainfall_mm < 700:
        stress_score += 2
    elif rainfall_mm < 900:
        stress_score += 1

    if humidity_percent < 45:
        stress_score += 2
    elif humidity_percent < 55:
        stress_score += 1

    if stress_score >= 4:
        return "High"

    if stress_score >= 2:
        return "Moderate"

    return "Low"


def estimate_yield_impact(
    crop: str,
    temperature_change_c: float,
    rainfall_change_percent: float,
    humidity_change_percent: float,
) -> float:
    impact = 0.0

    # Temperature stress
    if temperature_change_c > 0:
        impact -= temperature_change_c * 1.5

    # Rainfall stress
    if rainfall_change_percent < 0:
        impact += rainfall_change_percent * 0.20

    # Humidity change
    if humidity_change_percent < 0:
        impact += humidity_change_percent * 0.05

    # Soybean is somewhat more sensitive to heat stress.
    if crop.lower() == "soybean" and temperature_change_c > 2:
        impact -= 2.0

    return round(impact, 1)


def get_adaptations(
    crop: str,
    temperature_change_c: float,
    rainfall_change_percent: float,
) -> list[str]:
    adaptations = []

    if temperature_change_c > 1:
        adaptations.append(
            "Increase irrigation during critical growth stages."
        )

    if rainfall_change_percent < -10:
        adaptations.append(
            "Prioritize water conservation and soil moisture retention."
        )

    if temperature_change_c >= 2:
        adaptations.append(
            "Consider shifting planting toward a cooler seasonal window."
        )

    if crop.lower() == "soybean":
        adaptations.append(
            "Monitor flowering-stage heat and moisture stress closely."
        )

    if not adaptations:
        adaptations.append(
            "Maintain current management practices and monitor field conditions."
        )

    return adaptations


def get_sensitivity_points(
    temperature_change_c: float,
    rainfall_change_percent: float,
    humidity_change_percent: float,
) -> list[str]:
    points = []

    if temperature_change_c > 0:
        points.append(
            "Higher temperature increases heat-stress risk."
        )

    if rainfall_change_percent < 0:
        points.append(
            "Reduced rainfall increases water-stress risk."
        )

    if humidity_change_percent < 0:
        points.append(
            "Lower humidity can increase atmospheric moisture demand."
        )

    if not points:
        points.append(
            "The scenario produces limited additional climate stress."
        )

    return points


def run_climate_simulation(
    inputs: ClimateSimulationInput,
) -> ClimateSimulationResponse:

    baseline = BASELINE_DATA.get(
        inputs.plot_id,
        BASELINE_DATA[12],
    )

    scenario_temperature = (
        baseline["temperature_c"]
        + inputs.temperature_change_c
    )

    scenario_rainfall = (
        baseline["rainfall_mm"]
        * (1 + inputs.rainfall_change_percent / 100)
    )

    scenario_humidity = (
        baseline["humidity_percent"]
        + inputs.humidity_change_percent
    )

    stress_level = calculate_stress_level(
        scenario_temperature,
        scenario_rainfall,
        scenario_humidity,
    )

    yield_impact = estimate_yield_impact(
        inputs.crop,
        inputs.temperature_change_c,
        inputs.rainfall_change_percent,
        inputs.humidity_change_percent,
    )

    sensitivity_points = get_sensitivity_points(
        inputs.temperature_change_c,
        inputs.rainfall_change_percent,
        inputs.humidity_change_percent,
    )

    adaptations = get_adaptations(
        inputs.crop,
        inputs.temperature_change_c,
        inputs.rainfall_change_percent,
    )

    return ClimateSimulationResponse(
        crop=inputs.crop,
        plot_id=inputs.plot_id,
        baseline_temperature_c=baseline["temperature_c"],
        scenario_temperature_c=round(scenario_temperature, 1),
        baseline_rainfall_mm=baseline["rainfall_mm"],
        scenario_rainfall_mm=round(scenario_rainfall, 1),
        baseline_humidity_percent=baseline["humidity_percent"],
        scenario_humidity_percent=round(scenario_humidity, 1),
        stress_level=stress_level,
        estimated_yield_impact_percent=yield_impact,
        sensitivity_points=sensitivity_points,
        adaptations=adaptations,
    )