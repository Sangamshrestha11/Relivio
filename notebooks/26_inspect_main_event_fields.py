
import pandas as pd
from pathlib import Path

print("=" * 75)
print("RELIVIO - MAIN EVENT FIELD INVESTIGATION")
print("=" * 75)

dataset_path = Path("datasets/processed/desinventar_joined.csv")
dictionary_path = Path("reports/all_dictionary_fields.csv")

df = pd.read_csv(dataset_path, low_memory=False)
dictionary = pd.read_csv(dictionary_path)

# Normalise dictionary field names
dictionary_fields = set(
    dictionary["nombre_campo"].dropna().astype(str).str.upper()
)

# Identify columns not included in the supplementary dictionary
main_fields = [
    col for col in df.columns
    if col.upper() not in dictionary_fields
]

print(f"\nTotal dataset columns: {len(df.columns)}")
print(f"Supplementary dictionary fields: {len(dictionary_fields)}")
print(f"Remaining main event fields: {len(main_fields)}")

results = []

for col in main_fields:
    series = df[col]
    non_null = series.dropna()

    samples = []
    for value in non_null.head(3):
        samples.append(str(value)[:100])

    results.append({
        "field": col,
        "data_type": str(series.dtype),
        "missing_count": int(series.isna().sum()),
        "missing_percentage": round(series.isna().mean() * 100, 2),
        "unique_values": int(series.nunique()),
        "sample_values": " | ".join(samples)
    })

report = pd.DataFrame(results)

print("\nMAIN EVENT FIELD INVENTORY")
print("-" * 75)
print(report.to_string(index=False))

print("\nCOMPLETELY EMPTY MAIN EVENT FIELDS")
print("-" * 75)
print(
    report[report["missing_percentage"] == 100]["field"].tolist()
)

print("\nFIELDS WITH SOME MISSING VALUES")
print("-" * 75)
print(
    report[
        (report["missing_percentage"] > 0) &
        (report["missing_percentage"] < 100)
    ][["field", "missing_percentage"]].to_string(index=False)
)

# Save report
Path("reports").mkdir(exist_ok=True)
report.to_csv(
    "reports/main_event_field_inventory.csv",
    index=False
)

print("\nReport saved: reports/main_event_field_inventory.csv")
print("\nINVESTIGATION COMPLETED")
