import json
from pathlib import Path

from app.schemas.dashboard import DashboardOverview


DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "farm.json"


def load_farm_data() -> dict:
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def get_dashboard_overview(plot_id: int = 12) -> DashboardOverview:
    data = load_farm_data()

    plot = next(
        (plot for plot in data["plots"] if plot["id"] == plot_id),
        None,
    )

    if plot is None:
        raise ValueError(f"Plot {plot_id} not found")

    return DashboardOverview(
        farm=data["farm"],
        plot=plot,
        weather=data["weather"],
    )