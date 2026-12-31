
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

# Separate training and testing periods
train = positive[positive["fechano"] <= 2005].copy()
test = positive[positive["fechano"] > 2005].copy()

columns = [
    "clave",
    "serial",
    "evento",
    "name1",
    "fechano",
    "fechames",
    "afectados",
    "muertos",
    "heridos",
    "damnificados",
    "evacuados",
    "hay_afectados",
    "latitude",
    "longitude",
    "di_comments"
]

print("RELIVIO - EXTREME IMPACT INVESTIGATION")
print("---------------------------------------")

print("\n1. EXTREME RECORD COUNTS")
print("--------------------------------")

for name, data in [
    ("TRAINING", train),
    ("TESTING", test)
]:
    print(f"\n{name}")
    print("Above 1,000:", (data["afectados"] > 1000).sum())
    print("Above 10,000:", (data["afectados"] > 10000).sum())
    print("Above 100,000:", (data["afectados"] > 100000).sum())

print("\n2. LARGEST TRAINING RECORDS")
print("--------------------------------")

print(
    train.nlargest(15, "afectados")[columns]
    .to_string(index=False)
)

print("\n3. LARGEST TESTING RECORDS")
print("--------------------------------")

print(
    test.nlargest(15, "afectados")[columns]
    .to_string(index=False)
)

print("\n4. TARGET PERCENTILES")
print("--------------------------------")

print(
    positive["afectados"].quantile(
        [0.90, 0.95, 0.99, 0.995, 0.999]
    ).to_string()
)

print("\nExtreme impact investigation completed.")
