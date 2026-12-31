
import pandas as pd

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

positive = df[df["afectados"] > 0].copy()

positive["fechano"] = pd.to_numeric(
    positive["fechano"], errors="coerce"
)

positive["fechames"] = pd.to_numeric(
    positive["fechames"], errors="coerce"
)

print("RELIVIO - RELATED RECORD INVESTIGATION")
print("----------------------------------------")

# 1. Same district, disaster type, year and month
print("\n1. SAME DISTRICT, TYPE, YEAR AND MONTH")
print("----------------------------------------")

groups = (
    positive.groupby(
        ["name1", "evento", "fechano", "fechames"]
    )
    .filter(lambda group: len(group) > 1)
    .sort_values(["fechano", "fechames", "name1"])
)

columns = [
    "clave",
    "name1",
    "evento",
    "fechano",
    "fechames",
    "afectados",
    "di_comments"
]

if groups.empty:
    print("No matching groups found.")
else:
    print(groups[columns].to_string(index=False))

# 2. Same district, disaster type and affected count
print("\n2. MATCHING AFFECTED COUNTS")
print("----------------------------------------")

matching = (
    positive.groupby(
        ["name1", "evento", "afectados"]
    )
    .filter(lambda group: len(group) > 1)
    .sort_values(["name1", "evento", "afectados"])
)

if matching.empty:
    print("No matching groups found.")
else:
    print(matching[columns].to_string(index=False))

# 3. Comments suggesting shared or distributed records
print("\n3. COMMENTS SUGGESTING SHARED EVENTS")
print("----------------------------------------")

keywords = [
    "originally",
    "distributed",
    "data card",
    "as of",
    "same",
    "districts",
    "newspaper",
    "disaster review"
]

comments = positive["di_comments"].fillna("").str.lower()

mask = comments.apply(
    lambda comment: any(word in comment for word in keywords)
)

print(
    positive.loc[mask, columns]
    .to_string(index=False)
)

print("\nInvestigation completed.")
