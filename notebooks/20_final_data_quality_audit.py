
import pandas as pd
import numpy as np
from pathlib import Path

# --------------------------------------------------
# 1. LOAD DATASET
# --------------------------------------------------

DATA_PATH = Path("datasets/processed/desinventar_joined.csv")
OUTPUT_DIR = Path("reports")

OUTPUT_DIR.mkdir(exist_ok=True)

df = pd.read_csv(DATA_PATH, low_memory=False)

print("=" * 65)
print("RELIVIO - FINAL DATA QUALITY AUDIT")
print("=" * 65)

# --------------------------------------------------
# 2. GENERAL DATASET INFORMATION
# --------------------------------------------------

print("\n1. GENERAL INFORMATION")
print("-" * 65)

print("Total records:", len(df))
print("Total columns:", len(df.columns))
print("Year range:", df["fechano"].min(), "-", df["fechano"].max())
print("Unique districts:", df["name1"].nunique())
print("Unique disaster categories:", df["evento"].nunique())

# --------------------------------------------------
# 3. MISSING VALUES
# --------------------------------------------------

print("\n2. MISSING VALUE ANALYSIS")
print("-" * 65)

missing = pd.DataFrame({
    "column": df.columns,
    "missing_count": df.isna().sum().values,
    "missing_percentage": (
        df.isna().mean().values * 100
    ).round(2)
})

missing = missing.sort_values(
    "missing_percentage",
    ascending=False
)

print(missing.head(30).to_string(index=False))

missing.to_csv(
    OUTPUT_DIR / "missing_values_audit.csv",
    index=False
)

# --------------------------------------------------
# 4. DUPLICATE ANALYSIS
# --------------------------------------------------

print("\n3. DUPLICATE ANALYSIS")
print("-" * 65)

print(
    "Exact duplicate rows:",
    df.duplicated().sum()
)

for column in ["clave", "clave_ext", "serial", "uu_id"]:
    if column in df.columns:
        print(
            f"Duplicate {column} values:",
            df[column].duplicated().sum()
        )

# --------------------------------------------------
# 5. TARGET ANALYSIS
# --------------------------------------------------

print("\n4. TARGET VARIABLE ANALYSIS")
print("-" * 65)

target = pd.to_numeric(
    df["afectados"],
    errors="coerce"
)

print("Missing target:", target.isna().sum())
print("Zero target:", (target == 0).sum())
print("Positive target:", (target > 0).sum())
print("Negative target:", (target < 0).sum())

print("\nTarget descriptive statistics:")
print(target.describe(
    percentiles=[0.25, 0.50, 0.75, 0.90, 0.95, 0.99]
))

# --------------------------------------------------
# 6. HAY_AFECTADOS INVESTIGATION
# --------------------------------------------------

print("\n5. HAY_AFECTADOS ANALYSIS")
print("-" * 65)

if "hay_afectados" in df.columns:
    print(
        pd.crosstab(
            df["hay_afectados"],
            target,
            margins=False
        ).iloc[:, :10]
    )

    print("\nTarget status distribution:")
    print(df["hay_afectados"].value_counts(dropna=False))

# --------------------------------------------------
# 7. DISASTER CATEGORY DISTRIBUTION
# --------------------------------------------------

print("\n6. DISASTER CATEGORY DISTRIBUTION")
print("-" * 65)

positive_df = df[target > 0].copy()

category_counts = positive_df["evento"].value_counts()

print(category_counts.to_string())

category_counts.to_csv(
    OUTPUT_DIR / "disaster_category_distribution.csv"
)

# --------------------------------------------------
# 8. GEOGRAPHICAL DATA QUALITY
# --------------------------------------------------

print("\n7. COORDINATE VALIDATION")
print("-" * 65)

if {"latitude", "longitude"}.issubset(df.columns):

    positive_coords = positive_df[
        ["latitude", "longitude"]
    ]

    print(
        "Positive records with latitude=0:",
        (positive_coords["latitude"] == 0).sum()
    )

    print(
        "Positive records with longitude=0:",
        (positive_coords["longitude"] == 0).sum()
    )

    valid_coordinates = (
        positive_coords["latitude"].between(-90, 90)
        & positive_coords["longitude"].between(-180, 180)
        & ~(
            (positive_coords["latitude"] == 0)
            & (positive_coords["longitude"] == 0)
        )
    )

    print(
        "Positive records with potentially valid coordinates:",
        valid_coordinates.sum()
    )

# --------------------------------------------------
# 9. CANDIDATE FEATURE INVESTIGATION
# --------------------------------------------------

print("\n8. CANDIDATE FEATURE ANALYSIS")
print("-" * 65)

candidate_features = [
    "evento",
    "name1",
    "fechames",
    "fechano"
]

for column in candidate_features:

    if column in df.columns:

        print(f"\n{column}")
        print("Missing:", df[column].isna().sum())
        print("Unique values:", df[column].nunique())
        print("Sample values:")
        print(df[column].dropna().unique()[:15])

# --------------------------------------------------
# 10. EXPORT POSITIVE-IMPACT MODELLING SUBSET
# --------------------------------------------------

print("\n9. PROVISIONAL MODELLING SUBSET")
print("-" * 65)

model_df = df[
    target.notna() & (target > 0)
].copy()

print("Original records:", len(df))
print("Positive-impact records:", len(model_df))

model_df.to_csv(
    OUTPUT_DIR / "positive_impact_records.csv",
    index=False
)

print("\nAudit files saved in:", OUTPUT_DIR)

print("\nAUDIT COMPLETED")
