
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

# Keep records with positive affected population
positive = df[df["afectados"] > 0].copy()

print("RELIVIO - POSITIVE TARGET PROFILE")
print("----------------------------------")

print("\n1. DATASET SIZE")
print("----------------")
print("Total historical records:", len(df))
print("Positive target records:", len(positive))

# Disaster category analysis
print("\n2. POSITIVE RECORDS BY DISASTER TYPE")
print("-------------------------------------")

type_profile = positive.groupby("evento").agg(
    records=("afectados", "count"),
    average_affected=("afectados", "mean"),
    median_affected=("afectados", "median"),
    maximum_affected=("afectados", "max")
)

print(
    type_profile.sort_values(
        "records",
        ascending=False
    ).round(2).to_string()
)

# Year analysis
print("\n3. POSITIVE RECORDS BY DECADE")
print("------------------------------")

positive["decade"] = (
    positive["fechano"] // 10
) * 10

decade_profile = positive.groupby("decade").agg(
    records=("afectados", "count"),
    average_affected=("afectados", "mean"),
    median_affected=("afectados", "median")
)

print(decade_profile.round(2).to_string())

# Target distribution
print("\n4. TARGET DISTRIBUTION")
print("----------------------")

print(
    positive["afectados"].describe(
        percentiles=[0.25, 0.50, 0.75, 0.90, 0.95, 0.99]
    )
)

# Check repeated serials
print("\n5. SERIAL DUPLICATE CHECK")
print("-------------------------")

print(
    "Duplicate serials:",
    positive["serial"].duplicated().sum()
)

# Check disaster dates
print("\n6. DATE COVERAGE")
print("----------------")

print("Earliest year:", positive["fechano"].min())
print("Latest year:", positive["fechano"].max())

print("\nProfile completed.")
