from app.schemas.planner import (
    InputAllocation,
    PlantingTask,
    PlantingWindow,
    PlannerResponse,
)


def get_planner_data() -> PlannerResponse:

    tasks = [
        PlantingTask(
            id=1,
            title="Seedbed calibration",
            plot_id=12,
            crop="Sorghum",
            start_date="2026-04-10",
            end_date="2026-04-11",
            status="In Progress",
            priority="High",
        ),
        PlantingTask(
            id=2,
            title="Sorghum seeding",
            plot_id=12,
            crop="Sorghum",
            start_date="2026-04-12",
            end_date="2026-04-13",
            status="Scheduled",
            priority="High",
        ),
        PlantingTask(
            id=3,
            title="Soybean sowing",
            plot_id=8,
            crop="Soybean",
            start_date="2026-04-14",
            end_date="2026-04-16",
            status="Scheduled",
            priority="Medium",
        ),
    ]

    planting_windows = [
        PlantingWindow(
            plot_id=12,
            crop="Sorghum",
            start_date="2026-04-10",
            end_date="2026-04-13",
            suitability="Excellent",
        ),
        PlantingWindow(
            plot_id=8,
            crop="Soybean",
            start_date="2026-04-14",
            end_date="2026-04-18",
            suitability="Good",
        ),
        PlantingWindow(
            plot_id=15,
            crop="Maize",
            start_date="2026-04-18",
            end_date="2026-04-22",
            suitability="Good",
        ),
        PlantingWindow(
            plot_id=4,
            crop="Chickpea",
            start_date="2026-04-20",
            end_date="2026-04-24",
            suitability="Moderate",
        ),
    ]

    input_allocations = [
        InputAllocation(
            input_name="Sorghum seed",
            quantity=312,
            unit="kg",
            plot_id=12,
            crop="Sorghum",
        ),
        InputAllocation(
            input_name="Soybean seed",
            quantity=1180,
            unit="kg",
            plot_id=8,
            crop="Soybean",
        ),
        InputAllocation(
            input_name="Urea",
            quantity=2400,
            unit="kg",
            plot_id=12,
            crop="Sorghum",
        ),
    ]

    return PlannerResponse(
        active_sowing_window="Apr 12–24",
        active_area_ha=68.5,
        soil_readiness_score=91,
        frost_free_days=164,
        tasks=tasks,
        planting_windows=planting_windows,
        input_allocations=input_allocations,
    )