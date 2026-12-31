
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

# Focus on records with positive affected-population values
positive = df[df["afectados"] > 0].copy()

print("RELIVIO - CANDIDATE FEATURE INSPECTION")
print("---------------------------------------")

features = ["evento", "name1", "fechames", "fechano"]

for column in features:
    print(f"\nFEATURE: {column}")
    print("-" * 40)

    print("Missing values:", positive[column].isna().sum())
    print("Unique values:", positive[column].nunique())

    print("\nMost common values:")
    print(positive[column].value_counts().head(15).to_string())

# Inspect month values
print("\n\nMONTH VALIDATION")
print("----------------")

months = pd.to_numeric(
    positive["fechames"],
    errors="coerce"
)

print("Missing or non-numeric months:", months.isna().sum())
print("Valid months (1-12):", months.between(1, 12).sum())
print("Invalid months:", (~months.between(1, 12) & months.notna()).sum())

print("\nMonth distribution:")
print(months.value_counts().sort_index().to_string())

# Inspect disaster-type consistency
print("\n\nDISASTER TYPE INSPECTION")
print("------------------------")

print("Unique disaster types:")
for value in sorted(positive["evento"].dropna().astype(str).unique()):
    print(value)

print("\nFeature inspection completed.")
