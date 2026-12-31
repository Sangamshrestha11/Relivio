
import xml.etree.ElementTree as ET
from pathlib import Path
import pandas as pd

xml_path = Path("datasets/raw/Relivio-dataset/DI_export_npl.xml")

print("=" * 75)
print("RELIVIO - COMPLETE DESINVENTAR DICTIONARY")
print("=" * 75)

records = []
stack = []

for event, element in ET.iterparse(
    xml_path,
    events=("start", "end")
):
    tag = element.tag.split("}")[-1].lower()

    if event == "start":
        stack.append(tag)
        continue

    if tag == "tr" and "diccionario" in stack:
        record = {}

        for child in element:
            child_tag = child.tag.split("}")[-1].lower()
            record[child_tag] = (child.text or "").strip()

        records.append(record)
        element.clear()

    stack.pop()

df = pd.DataFrame(records)

print("\nTotal dictionary records:", len(df))
print("\nAvailable dictionary columns:")
print(df.columns.tolist())

print("\nALL DICTIONARY FIELD DEFINITIONS")
print("=" * 75)

for _, row in df.iterrows():
    print(
        f"\nInternal name: {row.get('nombre_campo', '')}"
        f"\nDescription:   {row.get('descripcion_campo', '')}"
        f"\nEnglish label: {row.get('label_campo_en', '')}"
        f"\nOriginal label:{row.get('label_campo', '')}"
    )
    print("-" * 75)

output = Path("reports/all_dictionary_fields.csv")
output.parent.mkdir(exist_ok=True)
df.to_csv(output, index=False)

print("\nSaved:", output)
print("\nINVESTIGATION COMPLETED")
