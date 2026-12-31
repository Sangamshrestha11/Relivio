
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

positive["fechames"] = pd.to_numeric(
    positive["fechames"],
    errors="coerce"
)

# Focus on records affecting more than 10,000 people
large = positive[
    positive["afectados"] > 10000
].copy()

print("RELIVIO - LARGE IMPACT EVENT INSPECTION")
print("----------------------------------------")

print("\n1. LARGE RECORDS BY YEAR")
print("--------------------------------")

print(
    large.groupby("fechano")
    .agg(
        records=("clave", "count"),
        districts=("name1", "nunique"),
        total_recorded_affected=("afectados", "sum"),
        maximum_affected=("afectados", "max")
    )
    .sort_values("records", ascending=False)
    .to_string()
)

print("\n2. LARGE RECORDS IN THE SAME YEAR AND MONTH")
print("--------------------------------------------")

grouped = (
    large.groupby(["fechano", "fechames"])
    .agg(
        records=("clave", "count"),
        districts=("name1", "nunique"),
        disaster_types=("evento", "nunique"),
        total_recorded_affected=("afectados", "sum")
    )
    .sort_values("records", ascending=False)
)

print(grouped.head(20).to_string())

print("\n3. LARGE RECORD DETAILS")
print("--------------------------------")

columns = [
    "clave",
    "serial",
    "evento",
    "name1",
    "fechano",
    "fechames",
    "afectados",
    "di_comments"
]

print(
    large.sort_values(
        "fechano"
    )[columns].to_string(index=False)
)

print("\nLarge impact event inspection completed.")
