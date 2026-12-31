
import pandas as pd

from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Load dataset
df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

# Keep records with positive affected-population values
positive = df[df["afectados"] > 0].copy()

positive["fechano"] = pd.to_numeric(
    positive["fechano"],
    errors="coerce"
)

# Chronological split
train = positive[positive["fechano"] <= 2005]
test = positive[positive["fechano"] > 2005]

# Target variable
y_train = train["afectados"]
y_test = test["afectados"]

print("RELIVIO - BASELINE MODEL EVALUATION")
print("------------------------------------")

print("\nTraining records:", len(y_train))
print("Testing records:", len(y_test))

# Evaluate two simple baselines
for strategy in ["median", "mean"]:

    model = DummyRegressor(strategy=strategy)

    # Fit using training data only
    model.fit(
        [[0]] * len(y_train),
        y_train
    )

    # Predict the test set
    predictions = model.predict(
        [[0]] * len(y_test)
    )

    # Calculate evaluation metrics
    mae = mean_absolute_error(y_test, predictions)

    rmse = mean_squared_error(
        y_test,
        predictions
    ) ** 0.5

    r2 = r2_score(y_test, predictions)

    print(f"\n{strategy.upper()} BASELINE")
    print("-" * 30)

    print("Constant prediction:", predictions[0])
    print("MAE:", round(mae, 2))
    print("RMSE:", round(rmse, 2))
    print("R²:", round(r2, 4))

print("\nBaseline evaluation completed.")
