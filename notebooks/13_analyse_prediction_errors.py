
import numpy as np
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error

# Load data
df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

positive = df[df["afectados"] > 0].copy()

positive["fechano"] = pd.to_numeric(
    positive["fechano"],
    errors="coerce"
)

positive["fechames"] = positive["fechames"].astype(str)

# Features and target
features = ["evento", "name1", "fechames"]

X = positive[features]
y = positive["afectados"]

# Chronological split
train_mask = positive["fechano"] <= 2005
test_mask = positive["fechano"] > 2005

X_train = X.loc[train_mask]
X_test = X.loc[test_mask]

y_train = y.loc[train_mask]
y_test = y.loc[test_mask]

# Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(handle_unknown="ignore"),
            features
        )
    ]
)

# Log-transformed Random Forest
model = Pipeline(
    steps=[
        ("preprocessing", preprocessor),
        (
            "random_forest",
            RandomForestRegressor(
                n_estimators=300,
                min_samples_leaf=5,
                random_state=42,
                n_jobs=-1
            )
        )
    ]
)

model.fit(X_train, np.log1p(y_train))

predictions = np.expm1(model.predict(X_test))

# Analyse predictions
results = pd.DataFrame({
    "actual": y_test.values,
    "predicted": predictions
})

results["absolute_error"] = abs(
    results["actual"] - results["predicted"]
)

print("RELIVIO - PREDICTION ERROR ANALYSIS")
print("------------------------------------")

print("\n1. OVERALL PREDICTION SUMMARY")
print("--------------------------------")

print("Actual average:", round(results["actual"].mean(), 2))
print("Predicted average:", round(results["predicted"].mean(), 2))

print("Actual median:", round(results["actual"].median(), 2))
print("Predicted median:", round(results["predicted"].median(), 2))

print(
    "Overall MAE:",
    round(mean_absolute_error(
        results["actual"],
        results["predicted"]
    ), 2)
)

# Group records by actual affected population
bins = [0, 20, 100, 1000, float("inf")]

labels = [
    "1-20 people",
    "21-100 people",
    "101-1000 people",
    "Above 1000 people"
]

results["impact_group"] = pd.cut(
    results["actual"],
    bins=bins,
    labels=labels
)

print("\n2. PERFORMANCE BY IMPACT GROUP")
print("--------------------------------")

summary = results.groupby(
    "impact_group",
    observed=False
).agg(
    records=("actual", "count"),
    average_actual=("actual", "mean"),
    average_predicted=("predicted", "mean"),
    MAE=("absolute_error", "mean")
)

print(summary.round(2).to_string())

print("\n3. LARGEST PREDICTION ERRORS")
print("--------------------------------")

largest_errors = results.sort_values(
    "absolute_error",
    ascending=False
).head(10)

print(
    largest_errors.round(2).to_string(index=False)
)

print("\nPrediction error analysis completed.")
