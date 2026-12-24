from fastapi import FastAPI, Query
import pandas as pd
from pathlib import Path
from src.predict import predict_demand

app = FastAPI(
    title="Smart Pathology ML API"
)

BASE_DIR = Path(__file__).resolve().parent.parent


@app.get("/")
def home():
    return {"message": "ML API is running"}


@app.get("/predict")
def predict(days: int = Query(default=7, ge=1, le=30)):

    df = pd.read_csv(
        BASE_DIR / "dataset/processed/cleaned_data.csv",
        parse_dates=["booking_date"]
    )

    daily = (
        df.groupby(["booking_date", "test_id"])
        .size()
        .unstack(fill_value=0)
        .asfreq("D", fill_value=0)
        .sort_index()
    )

    future = predict_demand(daily, days)

    future["date"] = future["date"].astype(str)

    return future.to_dict(orient="records")