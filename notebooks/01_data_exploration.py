
# from pathlib import Path
# import xml.etree.ElementTree as ET

# # Locate the main DesInventar XML file
# xml_path = Path("datasets/raw/Relivio-dataset/DI_export_npl.xml")

# print("RELIVIO - DATASET INSPECTION")
# print("----------------------------")

# # Check whether the file exists
# if xml_path.exists():

#     print("Dataset found successfully!")

#     # Display file size
#     file_size = xml_path.stat().st_size
#     file_size_mb = file_size / (1024 * 1024)

#     print(f"File size: {file_size_mb:.2f} MB")

#     # Read the XML root element
#     for event, element in ET.iterparse(xml_path, events=("start",)):
#         print(f"Root XML element: {element.tag}")
#         break

# else:
#     print("Dataset not found. Check the file path.")




from pathlib import Path
import xml.etree.ElementTree as ET
import pandas as pd

# File paths
xml_path = Path("datasets/raw/Relivio-dataset/DI_export_npl.xml")
output_dir = Path("datasets/processed")
output_dir.mkdir(parents=True, exist_ok=True)

# Store records
fichas = []
extensions = []

current_section = None

print("RELIVIO - DATASET PROFILING")
print("----------------------------")
print("Reading XML dataset...")

# Read both XML sections
for event, element in ET.iterparse(
    xml_path,
    events=("start", "end")
):

    if event == "start":
        if element.tag in ("fichas", "extension"):
            current_section = element.tag

    else:
        if current_section and element.tag == "TR":

            record = {
                child.tag: child.text
                for child in element
            }

            if current_section == "fichas":
                fichas.append(record)

            elif current_section == "extension":
                extensions.append(record)

            element.clear()

        elif element.tag in ("fichas", "extension"):
            current_section = None


# Convert to DataFrames
# df_fichas = pd.DataFrame(fichas)
# df_extensions = pd.DataFrame(extensions)

# print("\nJoining datasets...")

# # Join using verified identifiers
# df = df_fichas.merge(
#     df_extensions,
#     left_on="clave",
#     right_on="clave_ext",
#     how="inner",
#     validate="one_to_one",
#     suffixes=("_main", "_extension")
# )

# # Convert target to numeric
# df["afectados"] = pd.to_numeric(
#     df["afectados"],
#     errors="coerce"
# )

# # Basic dataset information
# print("\n1. DATASET OVERVIEW")
# print("-------------------")
# print("Fichas records:", len(df_fichas))
# print("Extension records:", len(df_extensions))
# print("Joined records:", len(df))
# print("Total columns:", len(df.columns))

# # Target quality
# target = df["afectados"]

# print("\n2. AFFECTED POPULATION TARGET")
# print("-----------------------------")
# print("Missing values:", target.isna().sum())
# print("Zero values:", (target == 0).sum())
# print("Negative values:", (target < 0).sum())
# print("Valid positive values:", (target > 0).sum())

# print("\n3. TARGET DISTRIBUTION")
# print("----------------------")
# print(target.describe())

# # Disaster categories
# print("\n4. TOP DISASTER TYPES")
# print("---------------------")
# print(df["evento"].value_counts().head(15))

# # Geographical coverage
# print("\n5. DISTRICT COVERAGE")
# print("--------------------")
# print("Unique districts:", df["name1"].nunique())
# print(df["name1"].value_counts().head(15))

# # Date coverage
# years = pd.to_numeric(df["fechano"], errors="coerce")

# print("\n6. YEAR COVERAGE")
# print("----------------")
# print("Missing years:", years.isna().sum())
# print("Earliest year:", years.min())
# print("Latest year:", years.max())

# # Save joined dataset
# output_path = output_dir / "desinventar_joined.csv"
# df.to_csv(output_path, index=False)

# print("\n7. OUTPUT")
# print("---------")
# print("Saved to:", output_path)
# print("\nDataset profiling completed.")

import pandas as pd

file_path = "datasets/processed/desinventar_joined.csv"

df = pd.read_csv(file_path)

print("RELIVIO - TARGET INVESTIGATION")
print("--------------------------------")

# 1. Investigate hay_afectados
print("\n1. HAY_AFECTADOS VALUE DISTRIBUTION")
print("------------------------------------")

print(df["hay_afectados"].value_counts(dropna=False))

print("\n2. RELATIONSHIP WITH AFFECTED POPULATION")
print("-----------------------------------------")

df["target_status"] = df["afectados"].apply(
    lambda x: "Zero" if x == 0 else "Positive" if x > 0 else "Missing"
)

print(pd.crosstab(
    df["hay_afectados"],
    df["target_status"],
    margins=True,
    dropna=False
))

# 3. Zero vs positive by disaster type
print("\n3. AFFECTED POPULATION BY DISASTER TYPE")
print("----------------------------------------")

type_analysis = df.groupby("evento").agg(
    total_records=("afectados", "count"),
    zero_records=("afectados", lambda x: (x == 0).sum()),
    positive_records=("afectados", lambda x: (x > 0).sum()),
    average_affected=("afectados", "mean")
)

type_analysis["zero_percentage"] = (
    type_analysis["zero_records"] /
    type_analysis["total_records"] * 100
)

print(
    type_analysis.sort_values(
        "total_records",
        ascending=False
    ).head(20).round(2)
)

# 4. Positive target distribution
print("\n4. POSITIVE AFFECTED-POPULATION DISTRIBUTION")
print("---------------------------------------------")

positive = df.loc[df["afectados"] > 0, "afectados"]

print(positive.describe(
    percentiles=[0.25, 0.50, 0.75, 0.90, 0.95, 0.99]
))

# 5. Largest affected-population records
print("\n5. TOP 10 LARGEST AFFECTED-POPULATION RECORDS")
print("----------------------------------------------")

columns = [
    "serial",
    "evento",
    "name1",
    "fechano",
    "afectados"
]

print(
    df.nlargest(10, "afectados")[columns].to_string(index=False)
)

print("\nInvestigation completed.")
