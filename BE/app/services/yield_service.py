from app.schemas.yields import (
    FeatureImportance,
    YieldPrediction,
    YieldPredictionInput,
    YieldPredictionResponse,
    YieldScenario,
)


# Prototype baseline yields for the demonstration farm.
# These are NOT predictions from a trained ML model yet.
BASELINE_YIELDS = {
    "sorghum": 6.84,
    "soybean": 3.42,
    "maize": 8.90,
    "chickpea": 2.16,
}


def get_baseline_yield(crop: str) -> float:
    crop_key = crop.lower().strip()

    return BASELINE_YIELDS.get(
        crop_key,
        5.0,
    )


def calculate_environment_adjustment(
    inputs: YieldPredictionInput,
) -> float:

    adjustment = 0.0

    # Soil pH
    if 6.0 <= inputs.soil_ph <= 7.0:
        adjustment += 0.05
    else:
        adjustment -= 0.05

    # Temperature
    if 20 <= inputs.temperature_c <= 30:
        adjustment += 0.05
    elif inputs.temperature_c > 34:
        adjustment -= 0.15
    else:
        adjustment -= 0.03

    # Humidity
    if 45 <= inputs.humidity_percent <= 75:
        adjustment += 0.03
    elif inputs.humidity_percent < 35:
        adjustment -= 0.05

    # Rainfall
    if 900 <= inputs.rainfall_mm <= 1300:
        adjustment += 0.05
    elif inputs.rainfall_mm < 700:
        adjustment -= 0.10
    elif inputs.rainfall_mm > 1600:
        adjustment -= 0.05

    # Nitrogen
    if 80 <= inputs.nitrogen_kg_ha <= 180:
        adjustment += 0.04
    elif inputs.nitrogen_kg_ha < 50:
        adjustment -= 0.08

    # Phosphorus
    if 20 <= inputs.phosphorus_kg_ha <= 80:
        adjustment += 0.02
    else:
        adjustment -= 0.02

    # Potassium
    if 40 <= inputs.potassium_kg_ha <= 120:
        adjustment += 0.04
    elif inputs.potassium_kg_ha < 30:
        adjustment -= 0.06

    return adjustment


def calculate_feature_importance() -> list[FeatureImportance]:

    return [
        FeatureImportance(
            feature="Rainfall",
            importance_percent=24.0,
        ),
        FeatureImportance(
            feature="Temperature",
            importance_percent=19.0,
        ),
        FeatureImportance(
            feature="Soil pH",
            importance_percent=16.0,
        ),
        FeatureImportance(
            feature="Nitrogen",
            importance_percent=14.0,
        ),
        FeatureImportance(
            feature="Potassium",
            importance_percent=11.0,
        ),
        FeatureImportance(
            feature="Humidity",
            importance_percent=9.0,
        ),
        FeatureImportance(
            feature="Phosphorus",
            importance_percent=7.0,
        ),
    ]


def calculate_scenarios(
    predicted_yield: float,
) -> list[YieldScenario]:

    baseline = predicted_yield

    optimized = baseline * 1.08
    drought = baseline * 0.88
    heat = baseline * 0.91

    return [
        YieldScenario(
            name="Baseline",
            yield_t_ha=round(baseline, 2),
            change_percent=0.0,
        ),
        YieldScenario(
            name="Optimized Management",
            yield_t_ha=round(optimized, 2),
            change_percent=8.0,
        ),
        YieldScenario(
            name="Drought Stress",
            yield_t_ha=round(drought, 2),
            change_percent=-12.0,
        ),
        YieldScenario(
            name="Heat Stress",
            yield_t_ha=round(heat, 2),
            change_percent=-9.0,
        ),
    ]


def get_optimization_recommendations(
    inputs: YieldPredictionInput,
) -> list[str]:

    recommendations = []

    if inputs.nitrogen_kg_ha < 80:
        recommendations.append(
            "Consider increasing nitrogen availability."
        )

    if inputs.potassium_kg_ha < 40:
        recommendations.append(
            "Improve potassium availability to support crop development."
        )

    if inputs.rainfall_mm < 900:
        recommendations.append(
            "Prioritize irrigation and soil moisture conservation."
        )

    if inputs.temperature_c > 30:
        recommendations.append(
            "Monitor heat stress and consider adjusting irrigation timing."
        )

    if inputs.soil_ph < 6.0 or inputs.soil_ph > 7.0:
        recommendations.append(
            "Review soil pH management for improved nutrient availability."
        )

    if not recommendations:
        recommendations.append(
            "Current conditions are generally favorable; maintain the existing management plan."
        )

    return recommendations


def predict_yield(
    inputs: YieldPredictionInput,
) -> YieldPredictionResponse:

    baseline_yield = get_baseline_yield(inputs.crop)

    adjustment = calculate_environment_adjustment(inputs)

    predicted_yield = baseline_yield * (1 + adjustment)

    predicted_yield = max(
        0.0,
        round(predicted_yield, 2),
    )

    # Prototype plot area.
    # Plot 12 is represented as a 24-hectare production area
    # to match the current frontend demonstration.
    plot_area_ha = 24.0

    predicted_total_tons = round(
        predicted_yield * plot_area_ha,
        2,
    )

    uncertainty = round(
        predicted_yield * 0.04,
        2,
    )

    p50 = predicted_yield

    p10 = max(
        0.0,
        round(p50 - uncertainty, 2),
    )

    p90 = round(
        p50 + uncertainty,
        2,
    )

    prediction_range = YieldPrediction(
        p10_t_ha=p10,
        p50_t_ha=p50,
        p90_t_ha=p90,
    )

    feature_importance = calculate_feature_importance()

    scenarios = calculate_scenarios(
        predicted_yield,
    )

    optimization_recommendations = get_optimization_recommendations(
        inputs,
    )

    return YieldPredictionResponse(
        plot_id=inputs.plot_id,
        crop=inputs.crop,
        predicted_yield_t_ha=predicted_yield,
        predicted_total_tons=predicted_total_tons,
        model_name="Prototype Yield Regressor",
        model_version="0.1",
        model_r2=0.0,
        prediction_uncertainty_t_ha=uncertainty,
        prediction_range=prediction_range,
        feature_importance=feature_importance,
        scenarios=scenarios,
        optimization_recommendations=optimization_recommendations,
    )