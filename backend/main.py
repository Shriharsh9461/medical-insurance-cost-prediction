
from pathlib import Path
import json
import joblib
import pandas as pd

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, field_validator
from typing import Literal
from fastapi.middleware.cors import CORSMiddleware

# File paths
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "insurance_model.pkl"
METRICS_PATH = BASE_DIR / "model_metrics.json"

# Initialize FastAPI
app = FastAPI(
    title="Medical Insurance Cost Prediction API",
    description="Predict medical insurance charges using Multiple Linear Regression",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://medical-insurance-cost-prediction-f.vercel.app"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained ML model
if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model file not found: {MODEL_PATH}"
    )

model = joblib.load(MODEL_PATH)


# Input data validation
class InsuranceInput(BaseModel):
    age: int = Field(ge=18, le=64)
    sex: Literal["male", "female"]
    bmi: float = Field(gt=0, le=100)
    children: int = Field(ge=0, le=20)
    smoker: Literal["yes", "no"]
    region: Literal[
        "southwest",
        "southeast",
        "northwest",
        "northeast"
    ]

    @field_validator("bmi")
    @classmethod
    def validate_bmi(cls, value):
        if not value == value or value == float("inf"):
            raise ValueError("BMI must be a finite number.")
        return value


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Medical Insurance Cost Prediction API is running"
    }


# Health check
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True
    }


# Model evaluation metrics
@app.get("/metrics")
def get_metrics():
    if not METRICS_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Metrics file not found"
        )

    with open(METRICS_PATH, "r", encoding="utf-8") as file:
        return json.load(file)


# Insurance cost prediction
@app.post("/predict")
def predict(data: InsuranceInput):

    if data.sex.lower() not in {"male", "female"}:
        raise HTTPException(
            status_code=422,
            detail="Sex must be male or female"
        )

    if data.smoker.lower() not in {"yes", "no"}:
        raise HTTPException(
            status_code=422,
            detail="Smoker must be yes or no"
        )

    if data.region.lower() not in {
        "southwest", "southeast", "northwest", "northeast"
    }:
        raise HTTPException(
            status_code=422,
            detail="Invalid region"
        )

    input_data = pd.DataFrame([{
        "age": data.age,
        "sex": data.sex.lower(),
        "bmi": data.bmi,
        "children": data.children,
        "smoker": data.smoker.lower(),
        "region": data.region.lower()
    }])

    raw_prediction = float(model.predict(input_data)[0])

    if raw_prediction < 0:
        return {
            "predicted_charges_usd": None,
            "currency": "USD",
            "status": "invalid_model_output",
            "note": (
                "The model generated a negative estimate. "
                "Please try different input values."
            )
        }

    return {
        "predicted_charges_usd": round(raw_prediction, 2),
        "currency": "USD",
        "status": "success",
        "note": "Educational estimate, not an actual insurance quote."
    }
