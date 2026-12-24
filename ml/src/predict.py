

# #Future Demand Prediction
# import pandas as pd
# import joblib
# from pathlib import Path

# ROOT = Path(__file__).resolve().parent.parent

# model = joblib.load(
#     ROOT / "models/demand_model.joblib"
# )

# metadata = joblib.load(
#     ROOT / "models/metadata.joblib"
# )


# def predict_demand(history, days=7):

#     history = history.copy()

#     results = []

#     for i in range(days):

#         date = history.index[-1] + pd.Timedelta(days=1)

#         row = {
#             "day": date.day,
#             "month": date.month,
#             "day_of_week": date.dayofweek
#         }

#         for test_id in metadata["test_ids"]:

#             row[f"lag_1_{test_id}"] = history[test_id].iloc[-1]

#             row[f"lag_7_{test_id}"] = history[test_id].iloc[-7]

#             row[f"mean_7_{test_id}"] = (
#                 history[test_id].tail(7).mean()
#             )

#         X = pd.DataFrame(
#             [row],
#             columns=metadata["features"]
#         )

#         prediction = model.predict(X)[0]

#         values = {
#             test_id: max(0, round(float(value)))
#             for test_id, value in zip(
#                 metadata["test_ids"],
#                 prediction
#             )
#         }

#         results.append({
#             "date": date,
#             **values
#         })

#         history.loc[date] = values

#     return pd.DataFrame(results)
import pandas as pd
import joblib
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

model = joblib.load(
    BASE_DIR / "models" / "demand_model.joblib"
)

metadata = joblib.load(
    BASE_DIR / "models" / "metadata.joblib"
)


def predict_demand(history, days=7):

    history = history.copy()
    history.index = pd.to_datetime(history.index)
    history = history.sort_index()

    results = []

    for i in range(days):

        date = history.index[-1] + pd.Timedelta(days=1)

        row = {
            "day": date.day,
            "month": date.month,
            "day_of_week": date.dayofweek
        }

        for test_id in metadata["test_ids"]:

            row[f"lag_1_{test_id}"] = history[test_id].iloc[-1]

            row[f"lag_7_{test_id}"] = history[test_id].iloc[-7]

            row[f"mean_7_{test_id}"] = (
                history[test_id].tail(7).mean()
            )

        X = pd.DataFrame(
            [row],
            columns=metadata["features"]
        )

        prediction = model.predict(X)[0]

        values = {
            test_id: max(0, round(float(value)))
            for test_id, value in zip(
                metadata["test_ids"], prediction
            )
        }

        results.append({
            "date": date,
            **values
        })

        history.loc[date] = values

    return pd.DataFrame(results)