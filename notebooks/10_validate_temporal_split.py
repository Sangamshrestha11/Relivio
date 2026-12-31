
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

# Provisional chronological split
train = positive[positive["fechano"] <= 2005].copy()
test = positive[positive["fechano"] > 2005].copy()

print("RELIVIO - TEMPORAL SPLIT VALIDATION")
print("------------------------------------")

print("\n1. DATASET SIZES")
print("----------------")
print("Total positive records:", len(positive))
print("Training records (1971-2005):", len(train))
print("Testing records (2006-2013):", len(test))

print("\n2. TARGET DISTRIBUTION")
print("----------------------")

for name, data in [
    ("TRAINING", train),
    ("TESTING", test)
]:
    print(f"\n{name}")
    print(data["afectados"].describe(
        percentiles=[0.25, 0.50, 0.75, 0.90, 0.95]
    ))

print("\n3. DISASTER TYPE COUNTS IN TRAINING")
print("-----------------------------------")
print(train["evento"].value_counts().to_string())

print("\n4. DISASTER TYPE COUNTS IN TESTING")
print("----------------------------------")
print(test["evento"].value_counts().to_string())

# Check whether test contains categories absent from training
train_types = set(train["evento"].dropna())
test_types = set(test["evento"].dropna())

unseen_types = test_types - train_types

print("\n5. UNSEEN DISASTER TYPES")
print("------------------------")
print("Types in training:", len(train_types))
print("Types in testing:", len(test_types))
print("Types in testing but absent from training:", unseen_types)

print("\n6. YEAR RANGES")
print("--------------")
print("Training:", train["fechano"].min(), "-", train["fechano"].max())
print("Testing:", test["fechano"].min(), "-", test["fechano"].max())

print("\nTemporal split validation completed.")
