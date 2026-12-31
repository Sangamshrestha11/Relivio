
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

ambiguous = df[
    (df["hay_afectados"] == -1) &
    (df["afectados"] == 0)
].copy()

print("RELIVIO - AMBIGUOUS RECORD ANALYSIS")
print("------------------------------------")

# Check evidence of other human impacts
impact_fields = [
    "muertos",
    "heridos",
    "damnificados",
    "evacuados",
    "reubicados"
]

print("\n1. RECORDS WITH OTHER HUMAN IMPACTS")
print("------------------------------------")

for field in impact_fields:

    values = pd.to_numeric(
        ambiguous[field],
        errors="coerce"
    )

    positive_count = (values > 0).sum()

    print(
        f"{field}: {positive_count} records "
        f"have values greater than zero"
    )

# Check comments
comments = ambiguous["di_comments"].fillna("").astype(str)

print("\n2. COMMENT ANALYSIS")
print("-------------------")

print("Records with comments:", (comments.str.strip() != "").sum())

keywords = [
    "affected",
    "people",
    "hospital",
    "admitted",
    "reported",
    "loss",
    "unknown"
]

for word in keywords:
    count = comments.str.contains(
        word,
        case=False,
        regex=False
    ).sum()

    print(f"Comments containing '{word}': {count}")

# Disaster category distribution
print("\n3. DISASTER CATEGORY DISTRIBUTION")
print("----------------------------------")

print(ambiguous["evento"].value_counts().head(15))

# Export records for further inspection
output_path = "datasets/processed/ambiguous_target_records.csv"

ambiguous.to_csv(output_path, index=False)

print("\n4. EXPORT")
print("---------")
print("Saved:", output_path)

print("\nAnalysis completed.")
