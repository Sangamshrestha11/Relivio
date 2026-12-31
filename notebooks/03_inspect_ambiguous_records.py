
import pandas as pd

file_path = "datasets/processed/desinventar_joined.csv"
df = pd.read_csv(file_path, low_memory=False)

print("RELIVIO - AMBIGUOUS TARGET RECORDS")
print("-----------------------------------")

# Records with the ambiguous combination
ambiguous = df[
    (df["hay_afectados"] == -1) &
    (df["afectados"] == 0)
].copy()

print("\nTotal ambiguous records:", len(ambiguous))

# Inspect related impact fields
columns = [
    "serial",
    "evento",
    "name1",
    "fechano",
    "fechames",
    "afectados",
    "hay_afectados",
    "damnificados",
    "hay_damnificados",
    "muertos",
    "heridos",
    "evacuados",
    "reubicados",
    "socorro",
    "di_comments"
]

available_columns = [
    col for col in columns if col in ambiguous.columns
]

print("\nSAMPLE OF 20 AMBIGUOUS RECORDS")
print("--------------------------------")

print(
    ambiguous[available_columns]
    .head(20)
    .to_string(index=False)
)

print("\nRELATED IMPACT FIELD SUMMARY")
print("--------------------------------")

related_fields = [
    "damnificados",
    "muertos",
    "heridos",
    "evacuados",
    "reubicados"
]

for field in related_fields:
    if field in ambiguous.columns:
        print(f"\n{field}:")
        print(ambiguous[field].value_counts(dropna=False).head(10))

print("\nInvestigation completed.")
