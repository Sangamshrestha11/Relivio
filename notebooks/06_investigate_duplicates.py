
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

positive = df[df["afectados"] > 0].copy()

print("RELIVIO - DUPLICATE RECORD INVESTIGATION")
print("-----------------------------------------")

# 1. Find duplicate serials
duplicate_mask = positive["serial"].duplicated(keep=False)

duplicates = positive[duplicate_mask].sort_values("serial")

print("\n1. DUPLICATE SERIAL RECORDS")
print("---------------------------")

print("Records involved:", len(duplicates))
print("Distinct duplicate serials:", duplicates["serial"].nunique())

# 2. Inspect relevant fields
columns = [
    "serial",
    "clave",
    "evento",
    "name1",
    "name2",
    "fechano",
    "fechames",
    "fechadia",
    "afectados",
    "latitude",
    "longitude"
]

available_columns = [
    col for col in columns if col in duplicates.columns
]

print(
    duplicates[available_columns].to_string(index=False)
)

# 3. Check whether clave is duplicated
print("\n2. CLAVE DUPLICATE CHECK")
print("------------------------")

print(
    "Duplicate claves in positive records:",
    positive["clave"].duplicated().sum()
)

print(
    "Duplicate claves among serial duplicates:",
    duplicates["clave"].duplicated().sum()
)

# 4. Check fully identical records
print("\n3. FULL RECORD DUPLICATE CHECK")
print("------------------------------")

print(
    "Fully identical positive records:",
    positive.duplicated().sum()
)

print("\nInvestigation completed.")
