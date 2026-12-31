
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

positive = df[df["afectados"] > 0].copy()

positive["fechano"] = pd.to_numeric(
    positive["fechano"],
    errors="coerce"
)

print("RELIVIO - TEMPORAL DISTRIBUTION ANALYSIS")
print("-----------------------------------------")

print("\n1. YEAR COVERAGE")
print("----------------")
print("Earliest year:", positive["fechano"].min())
print("Latest year:", positive["fechano"].max())
print("Unique years:", positive["fechano"].nunique())

print("\n2. RECORDS PER YEAR")
print("-------------------")
year_counts = (
    positive["fechano"]
    .value_counts()
    .sort_index()
)

print(year_counts.to_string())

print("\n3. RECORDS PER DECADE")
print("---------------------")
positive["decade"] = (
    (positive["fechano"] // 10) * 10
).astype("Int64")

print(
    positive["decade"]
    .value_counts()
    .sort_index()
    .to_string()
)

print("\n4. CUMULATIVE RECORD COUNTS")
print("--------------------------")

for cutoff in [1990, 1995, 2000, 2005, 2010]:
    earlier = (positive["fechano"] <= cutoff).sum()
    later = (positive["fechano"] > cutoff).sum()

    print(
        f"Up to {cutoff}: {earlier} records | "
        f"After {cutoff}: {later} records"
    )

print("\nTemporal analysis completed.")
