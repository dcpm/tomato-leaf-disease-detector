"""FastAPI backend: receives a leaf photo from the React page and returns the model's prediction.

Run from this folder:
    python -m uvicorn app:app --reload --port 8000
Interactive API docs: http://localhost:8000/docs
"""
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.staticfiles import StaticFiles

from predictor import InvalidImageError, TomatoLeafClassifier

MAX_UPLOAD_BYTES = 10 * 1024 * 1024  # 10 MB
FRONTEND_BUILD = Path(__file__).resolve().parents[1] / "frontend" / "dist"


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.classifier = TomatoLeafClassifier()  # load the model once, when the server starts
    yield


app = FastAPI(title="Tomato Leaf Disease Detector API", version="1.0.0", lifespan=lifespan)


@app.get("/api/health")
def health():
    return {"status": "ok", "device": str(app.state.classifier.device)}


@app.get("/api/info")
def info():
    """Classes the model can recognize, plus how well it did on the test set."""
    details = app.state.classifier.info
    return {
        "model_name": details["model_name"],
        "dataset": details["dataset"],
        "classes": details["classes"],
        "confidence_threshold": details["confidence_threshold"],
        "images": details["images"],
        "test_metrics": details["test_metrics"],
    }


@app.post("/api/predict")
def predict(file: UploadFile = File(..., description="Photo of a single tomato leaf (JPEG, PNG or WebP)")):
    data = file.file.read(MAX_UPLOAD_BYTES + 1)
    if not data:
        raise HTTPException(status_code=400, detail="The file is empty.")
    if len(data) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=400, detail="The image is larger than 10 MB.")
    try:
        return app.state.classifier.predict(data)
    except InvalidImageError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


# After `npm run build`, the same server also serves the React page at http://localhost:8000
if FRONTEND_BUILD.exists():
    app.mount("/", StaticFiles(directory=FRONTEND_BUILD, html=True), name="frontend")
