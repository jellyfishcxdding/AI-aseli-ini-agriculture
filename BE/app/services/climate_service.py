from app.schemas.climate import (
    ClimateAnalysisResponse,
    ClimateRisk,
    RainfallForecast,
    TemperatureForecast,
    CropVulnerability,
)


# Prototype climate data for the demonstration farm.
# These values are for the current AgriSense prototype
# and are not scientifically validated predictions.

PLOT_CLIMATE_DATA = {
    12: {
        "temperature_c": 24.5,
        "humidity_percent": 68.0,
        "rainfall_mm": 1100.0,
    },
    8: {
        "temperature_c": 24.2,
        "humidity_percent": 66.0,
        "rainfall_mm": 1080.0,
    },
    15: {
        "temperature_c": 25.0,
        "humidity_percent": 69.0,
        "rainfall_mm": 1150.0,
    },
}


def get_climate_risks(
    temperature_c: float,
    humidity_percent: float,
    rainfall_mm: float,
) -> list[ClimateRisk]:

    risks = []

    # Heat risk
    if temperature_c >= 34.5:
        risks.append(
            ClimateRisk(
                category="Heat Stress",
                level="High",
                description=(
                    "Temperature is above the farm heat-stress threshold."
                ),
            )
        )
    elif temperature_c >= 30:
        risks.append(
            ClimateRisk(
                category="Heat Stress",
                level="Moderate",
                description=(
                    "Elevated temperature may increase crop water demand."
                ),
            )
        )
    else:
        risks.append(
            ClimateRisk(
                category="Heat Stress",
                level="Low",
                description=(
                    "Current temperature is below the heat-stress threshold."
                ),
            )
        )

    # Rainfall risk
    if rainfall_mm < 700:
        risks.append(
            ClimateRisk(
                category="Rainfall",
                level="High",
                description=(
                    "Low rainfall may increase irrigation and water-stress requirements."
                ),
            )
        )
    elif rainfall_mm < 900:
        risks.append(
            ClimateRisk(
                category="Rainfall",
                level="Moderate",
                description=(
                    "Rainfall is below the preferred seasonal level."
                ),
            )
        )
    else:
        risks.append(
            ClimateRisk(
                category="Rainfall",
                level="Low",
                description=(
                    "Rainfall conditions are currently favorable."
                ),
            )
        )

    # Atmospheric moisture risk
    if humidity_percent < 45:
        risks.append(
            ClimateRisk(
                category="Humidity",
                level="High",
                description=(
                    "Low humidity can increase atmospheric moisture demand."
                ),
            )
        )
    elif humidity_percent < 55:
        risks.append(
            ClimateRisk(
                category="Humidity",
                level="Moderate",
                description=(
                    "Moderately low humidity may increase crop water demand."
                ),
            )
        )
    else:
        risks.append(
            ClimateRisk(
                category="Humidity",
                level="Low",
                description=(
                    "Relative humidity is within the current acceptable range."
                ),
            )
        )

    return risks


def calculate_overall_risk(
    risks: list[ClimateRisk],
) -> str:

    levels = [risk.level for risk in risks]

    if "High" in levels:
        return "High"

    if "Moderate" in levels:
        return "Moderate"

    return "Low"


def get_rainfall_forecast() -> list[RainfallForecast]:

    return [
        RainfallForecast(month="Apr", rainfall_mm=114.0),
        RainfallForecast(month="May", rainfall_mm=128.0),
        RainfallForecast(month="Jun", rainfall_mm=102.0),
        RainfallForecast(month="Jul", rainfall_mm=91.0),
        RainfallForecast(month="Aug", rainfall_mm=84.0),
        RainfallForecast(month="Sep", rainfall_mm=96.0),
    ]


def get_temperature_forecast() -> list[TemperatureForecast]:

    return [
        TemperatureForecast(month="Apr", temperature_c=24.2),
        TemperatureForecast(month="May", temperature_c=24.8),
        TemperatureForecast(month="Jun", temperature_c=25.1),
        TemperatureForecast(month="Jul", temperature_c=25.4),
        TemperatureForecast(month="Aug", temperature_c=25.8),
        TemperatureForecast(month="Sep", temperature_c=26.0),
    ]


def get_crop_vulnerabilities() -> list[CropVulnerability]:

    return [
        CropVulnerability(
            crop="Soybean",
            vulnerability="Moderate",
            reason=(
                "Sensitive to prolonged heat and moisture stress during flowering."
            ),
        ),
        CropVulnerability(
            crop="Sorghum",
            vulnerability="Low",
            reason=(
                "Strong drought resilience and relatively high heat tolerance."
            ),
        ),
        CropVulnerability(
            crop="Maize",
            vulnerability="Moderate",
            reason=(
                "High yield potential but greater water demand during critical growth stages."
            ),
        ),
        CropVulnerability(
            crop="Chickpea",
            vulnerability="Low",
            reason=(
                "Low seasonal water demand and good drought resilience."
            ),
        ),
    ]


def get_recommendations(
    overall_risk: str,
    risks: list[ClimateRisk],
) -> list[str]:

    recommendations = []

    if overall_risk == "High":
        recommendations.append(
            "Prioritize irrigation and water-conservation measures."
        )

    if overall_risk == "Moderate":
        recommendations.append(
            "Monitor field conditions closely during sensitive crop stages."
        )

    for risk in risks:

        if risk.category == "Heat Stress" and risk.level in ["High", "Moderate"]:
            recommendations.append(
                "Schedule irrigation during periods of elevated temperature."
            )

        if risk.category == "Rainfall" and risk.level in ["High", "Moderate"]:
            recommendations.append(
                "Improve soil moisture retention and prepare supplemental irrigation."
            )

        if risk.category == "Humidity" and risk.level in ["High", "Moderate"]:
            recommendations.append(
                "Monitor crop water demand and atmospheric moisture conditions."
            )

    if not recommendations:
        recommendations.append(
            "Continue current management practices and monitor climate conditions."
        )

    # Remove duplicate recommendations while preserving order.
    return list(dict.fromkeys(recommendations))


def get_climate_analysis(
    plot_id: int,
) -> ClimateAnalysisResponse:

    climate = PLOT_CLIMATE_DATA.get(
        plot_id,
        PLOT_CLIMATE_DATA[12],
    )

    risks = get_climate_risks(
        temperature_c=climate["temperature_c"],
        humidity_percent=climate["humidity_percent"],
        rainfall_mm=climate["rainfall_mm"],
    )

    overall_risk = calculate_overall_risk(risks)

    rainfall_forecast = get_rainfall_forecast()

    temperature_forecast = get_temperature_forecast()

    crop_vulnerabilities = get_crop_vulnerabilities()

    recommendations = get_recommendations(
        overall_risk,
        risks,
    )

    return ClimateAnalysisResponse(
        plot_id=plot_id,
        overall_risk=overall_risk,
        climate_risks=risks,
        rainfall_forecast=rainfall_forecast,
        temperature_forecast=temperature_forecast,
        crop_vulnerabilities=crop_vulnerabilities,
        recommendations=recommendations,
    )