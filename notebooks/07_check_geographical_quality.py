
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

positive = df[df["afectados"] > 0].copy()

print("RELIVIO - GEOGRAPHICAL DATA QUALITY")
print("------------------------------------")

# Convert coordinates to numeric
positive["latitude"] = pd.to_numeric(
    positive["latitude"], errors="coerce"
)

positive["longitude"] = pd.to_numeric(
    positive["longitude"], errors="coerce"
)

# 1. Missing coordinates
missing = (
    positive["latitude"].isna() |
    positive["longitude"].isna()
)

print("\n1. MISSING COORDINATES")
print("----------------------")
print("Records:", missing.sum())

# 2. Zero coordinates
zero = (
    (positive["latitude"] == 0) |
    (positive["longitude"] == 0)
)

print("\n2. ZERO COORDINATES")
print("-------------------")
print("Records:", zero.sum())

# 3. Valid Nepal coordinate range
valid_nepal = (
    positive["latitude"].between(26, 31) &
    positive["longitude"].between(80, 89)
)

print("\n3. COORDINATE RANGE CHECK")
print("-------------------------")
print("Within approximate Nepal bounds:", valid_nepal.sum())
print("Outside approximate Nepal bounds:", (~valid_nepal).sum())

# 4. Coordinate statistics
print("\n4. COORDINATE STATISTICS")
print("------------------------")

print(positive[["latitude", "longitude"]].describe())

# 5. Inspect records outside approximate bounds
print("\n5. SAMPLE INVALID COORDINATE RECORDS")
print("------------------------------------")

columns = [
    "clave",
    "evento",
    "name1",
    "fechano",
    "afectados",
    "latitude",
    "longitude"
]

print(
    positive.loc[
        ~valid_nepal,
        columns
    ].head(15).to_string(index=False)
)

print("\nGeographical investigation completed.")
