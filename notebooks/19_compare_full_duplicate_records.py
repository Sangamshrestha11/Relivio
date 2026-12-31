
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

candidate_groups = [
    ("Rautahat epidemic 1978", [1485, 1487]),
    ("Jhapa fire 1985", [3044, 3045]),
    ("Lalitpur flood 1981", [2856, 2858]),
    ("Doti thunderstorm 1998", [6268, 6272]),
    ("Gorkha epidemic 1983", [1712, 1714]),
    ("Jhapa epidemic 1983", [1972, 1980]),
    ("Jhapa epidemic 1984", [2008, 2015]),
]

print("RELIVIO - FULL RECORD COMPARISON")
print("=" * 65)

# Identifiers are excluded because different records must have
# different primary keys. Serial is checked separately.
identifier_columns = ["clave", "serial"]

for group_name, claves in candidate_groups:

    records = (
        df[df["clave"].isin(claves)]
        .set_index("clave")
    )

    print(f"\n{group_name}")
    print("-" * 65)

    if len(records) != 2:
        print("Expected two records, found:", len(records))
        continue

    first = records.iloc[0]
    second = records.iloc[1]

    comparable_columns = [
        col for col in records.columns
        if col not in identifier_columns
    ]

    differences = []

    for col in comparable_columns:
        value1 = first[col]
        value2 = second[col]

        if pd.isna(value1) and pd.isna(value2):
            continue

        if pd.isna(value1) != pd.isna(value2):
            differences.append((col, value1, value2))
            continue

        if value1 != value2:
            differences.append((col, value1, value2))

    print("Serial values:", first["serial"], "/", second["serial"])
    print("Compared fields:", len(comparable_columns))
    print("Different fields:", len(differences))

    if differences:
        print("\nDifferences:")
        for col, value1, value2 in differences:
            print(f"{col}: {value1}  |  {value2}")
    else:
        print("All compared fields match.")

print("\nComparison completed.")
