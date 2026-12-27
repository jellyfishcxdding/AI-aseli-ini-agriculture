from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.dashboard import router as dashboard_router
from app.api.crops import router as crops_router
from app.api.simulation import router as simulation_router
from app.api.climate import router as climate_router
from app.api.yields import router as yield_router
from app.api.planner import router as planner_router
from app.api.settings import router as settings_router

app = FastAPI(
    title="AgriSense AI API",
    description="Agricultural decision-support backend",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(dashboard_router)
app.include_router(crops_router)
app.include_router(simulation_router)
app.include_router(climate_router)
app.include_router(yield_router)
app.include_router(planner_router)
app.include_router(settings_router)

@app.get("/")
def root():
    return {
        "message": "AgriSense AI API is running",
        "status": "ok",
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
    }