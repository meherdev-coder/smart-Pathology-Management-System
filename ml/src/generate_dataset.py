import pandas as pd
import random
from datetime import datetime, timedelta
from pathlib import Path

random.seed(42)

tests = {
    1: "CBC",
    2: "Blood Sugar",
    3: "Lipid Profile",
    4: "Thyroid",
    5: "Urine R/E"
}

start_date = datetime(2025, 1, 1)

records = []
booking_id = 1

for day in range(365):

    date = start_date + timedelta(days=day)

    for test_id, test_name in tests.items():

        count = random.randint(10, 30)

        for i in range(count):

            records.append({
                "booking_id": booking_id,
                "booking_date": date.strftime("%Y-%m-%d"),
                "test_id": test_id,
                "test_name": test_name,
                "booking_status": "Completed"
            })

            booking_id += 1

df = pd.DataFrame(records)

Path("dataset/raw").mkdir(
    parents=True,
    exist_ok=True
)

df.to_csv(
    "dataset/raw/test_bookings.csv",
    index=False
)

print("Dataset Generated Successfully")
print("Total Records:", len(df))
print(df.head())