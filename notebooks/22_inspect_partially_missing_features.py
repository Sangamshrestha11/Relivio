
import pandas as pd
from pathlib import Path

# Load dataset
df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

OUTPUT_DIR = Path("reports")
OUTPUT_DIR.mkdir(exist_ok=True)

partial_columns = [
    "magnitud2",
    "otros",
    "descausa",
    "di_comments",
    "lugar",
    "name2",
    "level2",
    "causa",
    "fechapor",
    "fechafec",
    "fuentes"
]

print("=" * 70)
print("RELIVIO - PARTIALLY MISSING COLUMN INVESTIGATION")
print("=" * 70)

df["afectados"] = pd.to_numeric(
    df["afectados"],
    errors="coerce"
)

df["impact_group"] = df["afectados"].apply(
    lambda x: (
        "Positive impact" if x > 0
        else "Zero impact" if x == 0
        else "Missing/invalid"
    )
)

summary = []

for column in partial_columns:

    if column not in df.columns:
        continue

    missing = df[column].isna()

    positive = df["afectados"] > 0
    zero = df["afectados"] == 0

    missing_positive = (missing & positive).sum()
    missing_zero = (missing & zero).sum()

    print("\n" + "=" * 70)
    print("COLUMN:", column)
    print("-" * 70)

    print("Data type:", df[column].dtype)
    print("Missing:", missing.sum())
    print("Non-missing:", df[column].notna().sum())
    print(
        "Missing percentage:",
        round(missing.mean() * 100, 2), "%"
    )

    print("\nMissing by impact group:")
    print(
        "Positive-impact records:",
        missing_positive,
        "/",
        positive.sum()
    )
    print(
        "Zero-impact records:",
        missing_zero,
        "/",
        zero.sum()
    )

    print("\nMost common recorded values:")

    print(
        df[column]
        .dropna()
        .astype(str)
        .value_counts()
        .head(10)
        .to_string()
    )

    print("\nExample non-missing values:")

    examples = (
        df.loc[df[column].notna(), column]
        .astype(str)
        .drop_duplicates()
        .head(10)
        .tolist()
    )

    for value in examples:
        print("-", value[:200])

    summary.append({
        "column": column,
        "missing_count": missing.sum(),
        "missing_percentage": round(
            missing.mean() * 100, 2
        ),
        "missing_positive": missing_positive,
        "missing_zero": missing_zero,
        "unique_non_missing": df[column].nunique()
    })

summary_df = pd.DataFrame(summary)

summary_df.to_csv(
    OUTPUT_DIR / "partial_missing_detailed_analysis.csv",
    index=False
)

print("\n" + "=" * 70)
print("INVESTIGATION COMPLETED")
print("Report saved in:", OUTPUT_DIR)
print("=" * 70)
