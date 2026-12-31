
import pandas as pd
from pathlib import Path

print("=" * 75)
print("RELIVIO - DICTIONARY AND DATASET FIELD COMPARISON")
print("=" * 75)

data_path = Path("datasets/processed/desinventar_joined.csv")
dictionary_path = Path("reports/all_dictionary_fields.csv")

df = pd.read_csv(data_path, low_memory=False)
dictionary = pd.read_csv(dictionary_path)

# Normalise names for comparison
dataset_columns = {
    col.strip().upper(): col for col in df.columns
}

dictionary["normalised_name"] = (
    dictionary["nombre_campo"].astype(str).str.strip().str.upper()
)

matched = []
unmatched = []

for _, row in dictionary.iterrows():
    field = row["normalised_name"]

    if field in dataset_columns:
        actual_column = dataset_columns[field]

        matched.append({
            "dictionary_field": field,
            "dataset_column": actual_column,
            "missing_count": df[actual_column].isna().sum(),
            "missing_percentage": round(
                df[actual_column].isna().mean() * 100, 2
            ),
            "description": row.get("descripcion_campo", "")
        })
    else:
        unmatched.append(field)

matched_df = pd.DataFrame(matched)

print("\n1. OVERALL COMPARISON")
print("-" * 75)
print("Dataset columns:", len(df.columns))
print("Dictionary fields:", len(dictionary))
print("Matched dictionary fields:", len(matched))
print("Unmatched dictionary fields:", len(unmatched))

print("\n2. MATCHED DICTIONARY FIELDS")
print("-" * 75)

if not matched_df.empty:
    print(matched_df.to_string(index=False))

    print("\nMissingness summary:")
    print(
        matched_df["missing_percentage"]
        .describe()
        .round(2)
        .to_string()
    )

    print("\nCompletely empty matched fields:")
    empty = matched_df[
        matched_df["missing_percentage"] == 100
    ]
    print(empty["dictionary_field"].tolist())

    print("\nFields containing at least some data:")
    populated = matched_df[
        matched_df["missing_percentage"] < 100
    ]
    print(populated["dictionary_field"].tolist())

print("\n3. DICTIONARY FIELDS NOT FOUND IN DATASET")
print("-" * 75)
print(unmatched)

# Save reports
output_dir = Path("reports")
output_dir.mkdir(exist_ok=True)

matched_df.to_csv(
    output_dir / "dictionary_dataset_comparison.csv",
    index=False
)

pd.DataFrame({
    "unmatched_dictionary_field": unmatched
}).to_csv(
    output_dir / "unmatched_dictionary_fields.csv",
    index=False
)

print("\nReports saved in:", output_dir)
print("\nINVESTIGATION COMPLETED")
