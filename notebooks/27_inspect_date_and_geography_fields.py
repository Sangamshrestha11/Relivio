
import pandas as pd

print("=" * 75)
print("RELIVIO - DATE AND GEOGRAPHY INVESTIGATION")
print("=" * 75)

df = pd.read_csv(
    "datasets/processed/desinventar_joined.csv",
    low_memory=False
)

# ---------------------------------------------------------
# 1. DATE FIELD INVESTIGATION
# ---------------------------------------------------------

print("\n1. DATE FIELD INVESTIGATION")
print("-" * 75)

date_fields = ["fechano", "fechames", "fechadia", "fechafec", "fechapor"]

for field in date_fields:
    print(f"\n{field}")
    print("Data type:", df[field].dtype)
    print("Missing:", df[field].isna().sum())
    print("Unique values:", df[field].nunique())
    print("Most common values:")
    print(df[field].value_counts(dropna=False).head(10).to_string())

print("\nDAY VALUE INVESTIGATION")
print("-" * 75)

print("Day = 0:", (df["fechadia"] == 0).sum())
print("Day between 1 and 31:",
      df["fechadia"].between(1, 31).sum())
print("Day outside 0-31:",
      (~df["fechadia"].between(0, 31)).sum())

print("\nMONTH VALUE INVESTIGATION")
print("-" * 75)

print("Month between 1 and 12:",
      df["fechames"].between(1, 12).sum())

print("Month outside 1-12:",
      (~df["fechames"].between(1, 12)).sum())

print("\nYEAR RANGE")
print("-" * 75)

print("Minimum year:", df["fechano"].min())
print("Maximum year:", df["fechano"].max())

# ---------------------------------------------------------
# 2. INVESTIGATE fechafec
# ---------------------------------------------------------

print("\n2. INVESTIGATING fechafec")
print("-" * 75)

print("Sample values:")
print(df["fechafec"].dropna().head(20).to_list())

parsed_dates = pd.to_datetime(
    df["fechafec"],
    format="mixed",
    errors="coerce"
)

print("Successfully parsed dates:", parsed_dates.notna().sum())
print("Unparseable non-empty values:",
      (df["fechafec"].notna() & parsed_dates.isna()).sum())

if parsed_dates.notna().any():
    print("Earliest parsed date:", parsed_dates.min())
    print("Latest parsed date:", parsed_dates.max())

    comparison = pd.DataFrame({
        "recorded_year": df["fechano"],
        "recorded_month": df["fechames"],
        "parsed_year": parsed_dates.dt.year,
        "parsed_month": parsed_dates.dt.month
    })

    valid = parsed_dates.notna()

    year_mismatch = (
        comparison.loc[valid, "recorded_year"] !=
        comparison.loc[valid, "parsed_year"]
    )

    month_mismatch = (
        comparison.loc[valid, "recorded_month"] !=
        comparison.loc[valid, "parsed_month"]
    )

    print("Year mismatches:", year_mismatch.sum())
    print("Month mismatches:", month_mismatch.sum())

# ---------------------------------------------------------
# 3. GEOGRAPHY FIELD INVESTIGATION
# ---------------------------------------------------------

print("\n3. GEOGRAPHY FIELD INVESTIGATION")
print("-" * 75)

geo_fields = [
    "level0", "level1", "level2",
    "name0", "name1", "name2"
]

for field in geo_fields:
    print(f"\n{field}")
    print("Unique values:", df[field].nunique())
    print("Missing values:", df[field].isna().sum())
    print("Sample values:")
    print(df[field].dropna().drop_duplicates().head(10).to_list())

# ---------------------------------------------------------
# 4. DISTRICT TO REGION CONSISTENCY
# ---------------------------------------------------------

print("\n4. DISTRICT TO REGION CONSISTENCY")
print("-" * 75)

district_region = (
    df.groupby("name1")["name0"]
    .nunique()
    .sort_values(ascending=False)
)

print("Districts:", df["name1"].nunique())
print("Districts associated with multiple regions:",
      (district_region > 1).sum())

print("\nDistricts associated with multiple regions:")
print(district_region[district_region > 1].to_string())

print("\nDistrict to region sample:")
print(
    df[["name0", "name1"]]
    .drop_duplicates()
    .sort_values(["name0", "name1"])
    .head(30)
    .to_string(index=False)
)

# ---------------------------------------------------------
# 5. LOWER-LEVEL GEOGRAPHY MISSINGNESS
# ---------------------------------------------------------

print("\n5. LOWER-LEVEL GEOGRAPHY MISSINGNESS")
print("-" * 75)

print("name2 missing:", df["name2"].isna().sum())
print("level2 missing:", df["level2"].isna().sum())

print("\nname2 missing percentage by district:")
print(
    (df.groupby("name1")["name2"]
     .apply(lambda x: x.isna().mean() * 100)
     .sort_values(ascending=False)
     .head(15)
     .round(2)
     .to_string())
)

# ---------------------------------------------------------
# 6. SAVE REPORT
# ---------------------------------------------------------

report = pd.DataFrame({
    "field": date_fields + geo_fields,
    "missing_count": [
        df[field].isna().sum()
        for field in date_fields + geo_fields
    ],
    "unique_values": [
        df[field].nunique()
        for field in date_fields + geo_fields
    ]
})

report.to_csv(
    "reports/date_geography_investigation.csv",
    index=False
)

print("\nReport saved:")
print("reports/date_geography_investigation.csv")

print("\nINVESTIGATION COMPLETED")
