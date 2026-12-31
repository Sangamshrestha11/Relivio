
import numpy as np
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.ensemble import (
    RandomForestRegressor,
    ExtraTreesRegressor,
    GradientBoostingRegressor
)
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score


# 1. Load and prepare data
df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

positive = df[df["afectados"] > 0].copy()

positive["fechano"] = pd.to_numeric(
    positive["fechano"],
    errors="coerce"
)

positive = positive.dropna(subset=["fechano"])

features = ["evento", "name1", "fechames"]

# 2. Chronological split
train = positive[positive["fechano"] <= 2005].copy()
test = positive[positive["fechano"] > 2005].copy()

X_train = train[features]
X_test = test[features]

y_train = train["afectados"]
y_test = test["afectados"]

print("RELIVIO - DISTRICT AND CATEGORY BASELINE EXPERIMENT")
print("---------------------------------------------------")
print("Training records:", len(train))
print("Testing records:", len(test))
print("Training years:", train["fechano"].min(), "-", train["fechano"].max())
print("Testing years:", test["fechano"].min(), "-", test["fechano"].max())


# 3. Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(
                handle_unknown="ignore",
                sparse_output=False
            ),
            features
        )
    ]
)


# 4. Machine-learning models
models = {
    "Random Forest": RandomForestRegressor(
        n_estimators=300,
        min_samples_leaf=5,
        random_state=42,
        n_jobs=-1
    ),

    "Extra Trees": ExtraTreesRegressor(
        n_estimators=300,
        min_samples_leaf=5,
        random_state=42,
        n_jobs=-1
    ),

    "Gradient Boosting": GradientBoostingRegressor(
        n_estimators=100,
        learning_rate=0.05,
        max_depth=2,
        random_state=42
    )
}


# 5. Evaluation function
results = []

def evaluate(name, predictions):

    mae = mean_absolute_error(y_test, predictions)

    rmse = np.sqrt(
        mean_squared_error(y_test, predictions)
    )

    r2 = r2_score(y_test, predictions)

    print(f"\n{name}")
    print("MAE:", round(mae, 2))
    print("RMSE:", round(rmse, 2))
    print("R²:", round(r2, 4))

    results.append({
        "Model": name,
        "MAE": mae,
        "RMSE": rmse,
        "R2": r2
    })


# 6. Global median baseline
global_median = y_train.median()

global_baseline = np.full(
    len(y_test),
    global_median
)

evaluate(
    "Global Median Baseline",
    global_baseline
)


# 7. Disaster-category median baseline
category_stats = (
    train.groupby("evento")["afectados"]
    .agg(["median", "count"])
)

category_medians = category_stats["median"]

category_baseline = (
    test["evento"]
    .map(category_medians)
    .fillna(global_median)
    .to_numpy()
)

evaluate(
    "Disaster Category Median Baseline",
    category_baseline
)


# 8. District + disaster-category hierarchical baseline
# Minimum five historical records required for a district-category group.

MIN_GROUP_RECORDS = 5

district_category_stats = (
    train.groupby(["evento", "name1"])["afectados"]
    .agg(["median", "count"])
)

test_keys = pd.MultiIndex.from_frame(
    test[["evento", "name1"]]
)

pair_medians = (
    district_category_stats["median"]
    .reindex(test_keys)
    .to_numpy()
)

pair_counts = (
    district_category_stats["count"]
    .reindex(test_keys)
    .fillna(0)
    .to_numpy()
)

category_medians_for_test = (
    test["evento"]
    .map(category_stats["median"])
    .fillna(global_median)
    .to_numpy()
)

category_counts_for_test = (
    test["evento"]
    .map(category_stats["count"])
    .fillna(0)
    .to_numpy()
)

# Fallback: category median if enough historical records,
# otherwise global median.
fallback_predictions = np.where(
    category_counts_for_test >= MIN_GROUP_RECORDS,
    category_medians_for_test,
    global_median
)

# Use district + category median when enough historical records exist.
district_category_baseline = np.where(
    pair_counts >= MIN_GROUP_RECORDS,
    pair_medians,
    fallback_predictions
)

evaluate(
    "District + Category Median Baseline",
    district_category_baseline
)

print("\nHIERARCHICAL BASELINE DETAILS")
print("-----------------------------")
print("Minimum group records:", MIN_GROUP_RECORDS)
print("Test predictions using district + category:", (pair_counts >= MIN_GROUP_RECORDS).sum())
print("Test predictions using fallback:", (pair_counts < MIN_GROUP_RECORDS).sum())


# 9. Train and evaluate ML models
model_predictions = {}

for name, estimator in models.items():

    pipeline = Pipeline(
        steps=[
            ("preprocessing", preprocessor),
            ("model", estimator)
        ]
    )

    pipeline.fit(
        X_train,
        np.log1p(y_train)
    )

    log_predictions = pipeline.predict(X_test)

    predictions = np.expm1(
        np.clip(log_predictions, 0, 20)
    )

    model_predictions[name] = predictions

    evaluate(name, predictions)


# 10. Save model comparison
comparison = pd.DataFrame(results)

print("\n\nFINAL MODEL COMPARISON")
print("----------------------")
print(comparison.round(3).to_string(index=False))

comparison.to_csv(
    "reports/ml_model_comparison.csv",
    index=False
)

print("\nSaved: reports/ml_model_comparison.csv")


# 11. Gradient Boosting category error analysis
print("\n\nGRADIENT BOOSTING - CATEGORY ERROR ANALYSIS")
print("------------------------------------------")

category_results = []

gb_predictions = model_predictions["Gradient Boosting"]

for category in sorted(test["evento"].unique()):

    mask = test["evento"] == category

    actual = y_test[mask]
    predicted = gb_predictions[mask]

    category_mae = mean_absolute_error(
        actual,
        predicted
    )

    baseline_predictions = np.full(
        len(actual),
        global_median
    )

    baseline_mae = mean_absolute_error(
        actual,
        baseline_predictions
    )

    category_results.append({
        "Disaster Category": category,
        "Test Records": len(actual),
        "Actual Median": actual.median(),
        "Model MAE": category_mae,
        "Global Baseline MAE": baseline_mae
    })

category_report = pd.DataFrame(category_results)

print(category_report.round(2).to_string(index=False))

category_report.to_csv(
    "reports/category_error_analysis.csv",
    index=False
)

print("\nSaved: reports/category_error_analysis.csv")


# 12. Save baseline prediction comparison
baseline_report = pd.DataFrame({
    "Actual": y_test.to_numpy(),
    "Disaster Category": test["evento"].to_numpy(),
    "District": test["name1"].to_numpy(),
    "Global Median Prediction": global_baseline,
    "Category Median Prediction": category_baseline,
    "District Category Median Prediction": district_category_baseline,
    "Gradient Boosting Prediction": gb_predictions
})

baseline_report.to_csv(
    "reports/district_category_baseline_predictions.csv",
    index=False
)

print("\nSaved: reports/district_category_baseline_predictions.csv")

print("\nINVESTIGATION COMPLETED")
