
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

print("RELIVIO - SUSPECTED DUPLICATE INVESTIGATION")
print("--------------------------------------------")

# 1. Inspect repeated Kailali records
print("\n1. KAILALI FLOOD RECORDS - SEPTEMBER 2008")
print("--------------------------------------------")

kailali = df[
    (df["name1"].str.lower() == "kailali") &
    (df["evento"].str.upper() == "FLOOD") &
    (pd.to_numeric(df["fechano"], errors="coerce") == 2008) &
    (pd.to_numeric(df["fechames"], errors="coerce") == 9)
].copy()

columns = [
    "clave",
    "serial",
    "name1",
    "evento",
    "fechano",
    "fechames",
    "afectados",
    "muertos",
    "heridos",
    "damnificados",
    "di_comments"
]

print(
    kailali[columns].to_string(index=False)
)

# 2. Check whether complete rows are duplicated
print("\n2. EXACT DUPLICATE ROWS")
print("--------------------------------------------")

print(
    "Exact duplicate rows:",
    df.duplicated().sum()
)

# 3. Check repeated combinations
print("\n3. REPEATED DISTRICT, TYPE, DATE AND TARGET")
print("--------------------------------------------")

duplicate_groups = (
    df.groupby(
        ["name1", "evento", "fechano", "fechames", "afectados"],
        dropna=False
    )
    .filter(lambda group: len(group) > 1)
)

print("Number of records in repeated groups:",
      len(duplicate_groups))

print(
    duplicate_groups[columns]
    .head(100)
    .to_string(index=False)
)

# 4. Inspect repeated serial values
print("\n4. REPEATED SERIAL VALUES")
print("--------------------------------------------")

repeated_serials = df[
    df["serial"].notna() &
    df.duplicated(subset=["serial"], keep=False)
]

print(
    repeated_serials[columns]
    .sort_values("serial")
    .to_string(index=False)
)

print("\nInvestigation completed.")
