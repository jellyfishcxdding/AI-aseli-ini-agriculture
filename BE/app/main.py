from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AgriSense AI API",
    description="Agricultural decision-support backend for AgriSense AI",
    version="1.0.0",
)

# Allow the React/Vite frontend to communicate with the backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "AgriSense AI API is running",
        "status": "ok",
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "AgriSense AI Backend",
    }