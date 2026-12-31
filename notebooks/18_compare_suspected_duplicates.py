
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

print("RELIVIO - DETAILED DUPLICATE COMPARISON")
print("---------------------------------------")

# Candidate records identified from the previous investigation
candidate_groups = [
    ("Rautahat epidemic 1978", [1487, 1485]),
    ("Jhapa fire 1985", [3044, 3045]),
    ("Lalitpur flood 1981", [2856, 2858]),
    ("Doti thunderstorm 1998", [6268, 6272]),
    ("Gorkha epidemic 1983", [1712, 1714]),
    ("Jhapa epidemic 1983", [1972, 1980]),
    ("Jhapa epidemic 1984", [2008, 2015]),
]

for group_name, claves in candidate_groups:

    print(f"\n\nGROUP: {group_name}")
    print("=" * 70)

    records = df[df["clave"].isin(claves)].copy()

    if records.empty:
        print("No matching records found.")
        continue

    # Display available fields useful for comparison
    preferred_columns = [
        "clave",
        "serial",
        "evento",
        "name1",
        "fechano",
        "fechames",
        "fechadia",
        "muertos",
        "heridos",
        "afectados",
        "damnificados",
        "evacuados",
        "di_comments",
    ]

    columns = [
        col for col in preferred_columns
        if col in records.columns
    ]

    print(records[columns].to_string(index=False))

print("\n\nInvestigation completed.")
