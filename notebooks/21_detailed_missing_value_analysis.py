
import pandas as pd
from pathlib import Path

# Load original joined dataset
df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

OUTPUT_DIR = Path("reports")
OUTPUT_DIR.mkdir(exist_ok=True)

print("=" * 65)
print("RELIVIO - DETAILED MISSING VALUE ANALYSIS")
print("=" * 65)

# Calculate missing values
missing_report = pd.DataFrame({
    "column": df.columns,
    "data_type": df.dtypes.astype(str).values,
    "missing_count": df.isna().sum().values,
    "missing_percentage": (
        df.isna().mean().values * 100
    ).round(2),
    "non_missing_count": df.notna().sum().values
})

# Categorise columns
completely_empty = missing_report[
    missing_report["missing_percentage"] == 100
]

partially_missing = missing_report[
    (missing_report["missing_percentage"] > 0)
    & (missing_report["missing_percentage"] < 100)
]

complete_columns = missing_report[
    missing_report["missing_percentage"] == 0
]

print("\n1. OVERALL SUMMARY")
print("-" * 65)

print("Total columns:", len(df.columns))
print("Completely empty columns:", len(completely_empty))
print("Partially missing columns:", len(partially_missing))
print("Columns with no missing values:", len(complete_columns))

print("\n2. COMPLETELY EMPTY COLUMNS")
print("-" * 65)

for column in completely_empty["column"]:
    print(column)

print("\n3. PARTIALLY MISSING COLUMNS")
print("-" * 65)

if len(partially_missing) > 0:
    print(
        partially_missing.sort_values(
            "missing_percentage",
            ascending=False
        ).to_string(index=False)
    )
else:
    print("No partially missing columns found.")

print("\n4. IMPORTANT FEATURE MISSINGNESS")
print("-" * 65)

important_columns = [
    "afectados",
    "hay_afectados",
    "evento",
    "name1",
    "fechano",
    "fechames",
    "latitude",
    "longitude"
]

for column in important_columns:
    if column in df.columns:
        print(
            f"{column}: "
            f"{df[column].isna().sum()} missing "
            f"({df[column].isna().mean() * 100:.2f}%)"
        )

print("\n5. EXPORTING REPORTS")
print("-" * 65)

missing_report.to_csv(
    OUTPUT_DIR / "complete_missing_value_report.csv",
    index=False
)

completely_empty.to_csv(
    OUTPUT_DIR / "completely_empty_columns.csv",
    index=False
)

partially_missing.to_csv(
    OUTPUT_DIR / "partially_missing_columns.csv",
    index=False
)

print("Reports saved in:", OUTPUT_DIR)
print("\nANALYSIS COMPLETED")
