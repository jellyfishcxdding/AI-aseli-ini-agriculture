import json
from pathlib import Path

from app.schemas.crop import (
    CropComparison,
    CropComparisonInput,
    CropComparisonResponse,
    CropRecommendation,
    CropRecommendationInput,
    CropRecommendationResponse,
)


DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "crop.json"


def load_crop_data() -> list[dict]:
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        data = json.load(file)

    return data["crops"]


def score_range(
    value: float,
    minimum: float,
    maximum: float,
) -> float:
    if minimum <= value <= maximum:
        return 100.0

    if value < minimum:
        distance = minimum - value
    else:
        distance = value - maximum

    range_size = maximum - minimum

    if range_size == 0:
        return 0.0

    score = 100 - (distance / range_size) * 100

    return max(0.0, score)


def calculate_crop_score(
    crop: dict,
    inputs: CropRecommendationInput,
) -> tuple[float, list[str]]:

    ph_score = score_range(
        inputs.soil_ph,
        crop["optimal_ph"]["min"],
        crop["optimal_ph"]["max"],
    )

    temperature_score = score_range(
        inputs.temperature_c,
        crop["optimal_temperature_c"]["min"],
        crop["optimal_temperature_c"]["max"],
    )

    humidity_score = score_range(
        inputs.humidity_percent,
        crop["optimal_humidity_percent"]["min"],
        crop["optimal_humidity_percent"]["max"],
    )

    rainfall_score = score_range(
        inputs.rainfall_mm,
        crop["seasonal_water_demand_mm"] * 0.7,
        crop["seasonal_water_demand_mm"] * 1.3,
    )

    nitrogen_score = score_range(
        inputs.nitrogen_kg_ha,
        crop["nitrogen_requirement_kg_ha"] * 0.5,
        crop["nitrogen_requirement_kg_ha"] * 1.5,
    )

    phosphorus_score = score_range(
        inputs.phosphorus_kg_ha,
        20,
        80,
    )

    potassium_score = score_range(
        inputs.potassium_kg_ha,
        40,
        120,
    )

    score = (
        ph_score * 0.20
        + rainfall_score * 0.20
        + temperature_score * 0.15
        + potassium_score * 0.15
        + humidity_score * 0.10
        + nitrogen_score * 0.10
        + phosphorus_score * 0.10
    )

    reasoning = []

    if ph_score >= 90:
        reasoning.append(
            "Soil pH is within the optimal range."
        )

    if temperature_score >= 90:
        reasoning.append(
            "Temperature is suitable for this crop."
        )

    if humidity_score >= 90:
        reasoning.append(
            "Relative humidity is suitable."
        )

    if rainfall_score >= 90:
        reasoning.append(
            "Rainfall conditions are favorable."
        )

    if nitrogen_score >= 90:
        reasoning.append(
            "Nitrogen availability is suitable."
        )

    if phosphorus_score >= 90:
        reasoning.append(
            "Phosphorus availability is suitable."
        )

    if potassium_score >= 90:
        reasoning.append(
            "Potassium availability is suitable."
        )

    if not reasoning:
        reasoning.append(
            "The crop has partial suitability based on the supplied conditions."
        )

    return round(score, 1), reasoning


def get_crop_recommendations(
    inputs: CropRecommendationInput,
) -> CropRecommendationResponse:

    crops = load_crop_data()

    recommendations = []

    for crop in crops:

        score, reasoning = calculate_crop_score(
            crop,
            inputs,
        )

        recommendations.append(
            CropRecommendation(
                crop=crop,
                match_percentage=score,
                reasoning=reasoning,
            )
        )

    recommendations.sort(
        key=lambda recommendation: recommendation.match_percentage,
        reverse=True,
    )

    return CropRecommendationResponse(
        recommendations=recommendations
    )


# ============================================================
# CROP COMPARISON
# ============================================================

def compare_crops(
    inputs: CropComparisonInput,
) -> CropComparisonResponse:

    crops = load_crop_data()

    selected_crops = {
        crop_name.lower().strip()
        for crop_name in inputs.crops
    }

    comparisons = []

    for crop in crops:

        if crop["name"].lower().strip() not in selected_crops:
            continue

        # Reuse the existing crop scoring system.
        recommendation_input = CropRecommendationInput(
            nitrogen_kg_ha=inputs.nitrogen_kg_ha,
            phosphorus_kg_ha=inputs.phosphorus_kg_ha,
            potassium_kg_ha=inputs.potassium_kg_ha,
            soil_ph=inputs.soil_ph,
            temperature_c=inputs.temperature_c,
            humidity_percent=inputs.humidity_percent,
            rainfall_mm=inputs.rainfall_mm,
        )

        score, reasoning = calculate_crop_score(
            crop,
            recommendation_input,
        )

        # Conditions that are favorable for the crop.
        strengths = reasoning.copy()

        # Conditions that may negatively affect the crop.
        weaknesses = []

        if (
            inputs.rainfall_mm
            < crop["seasonal_water_demand_mm"] * 0.7
        ):
            weaknesses.append(
                "Rainfall is below the preferred water range."
            )

        if (
            inputs.temperature_c
            > crop["heat_stress_threshold_c"]
        ):
            weaknesses.append(
                "Temperature is above the crop's heat stress threshold."
            )

        if inputs.soil_ph < crop["optimal_ph"]["min"]:

            weaknesses.append(
                "Soil pH is below the optimal range."
            )

        elif inputs.soil_ph > crop["optimal_ph"]["max"]:

            weaknesses.append(
                "Soil pH is above the optimal range."
            )

        if not weaknesses:

            weaknesses.append(
                "No major weakness detected under the supplied conditions."
            )

        comparisons.append(
            CropComparison(
                crop=crop,
                suitability_percentage=score,
                strengths=strengths,
                weaknesses=weaknesses,
            )
        )

    comparisons.sort(
        key=lambda comparison: comparison.suitability_percentage,
        reverse=True,
    )

    return CropComparisonResponse(
        plot_id=inputs.plot_id,
        comparisons=comparisons,
    )