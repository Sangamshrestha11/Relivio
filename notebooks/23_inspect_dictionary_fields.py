
import xml.etree.ElementTree as ET
from pathlib import Path
import pandas as pd

print("=" * 70)
print("RELIVIO - DESINVENTAR FIELD DICTIONARY INVESTIGATION")
print("=" * 70)

xml_path = Path("datasets/raw/Relivio-dataset/DI_export_npl.xml")

target_fields = {
    "magnitud2", "otros", "descausa", "di_comments",
    "lugar", "name2", "level2", "causa",
    "fechapor", "fechafec", "fuentes",
    "afectados", "evento", "name1",
    "fechano", "fechames", "hay_afectados"
}

def local_tag(tag):
    return tag.split("}")[-1].lower()

found = []
stack = []
dictionary_records = 0
sample_printed = 0

print("\nReading XML dictionary records...\n")

for event, element in ET.iterparse(
    xml_path,
    events=("start", "end")
):
    tag = local_tag(element.tag)

    if event == "start":
        stack.append(tag)
        continue

    # Process a complete TR record before clearing its children.
    if tag == "tr":
        inside_dictionary = "diccionario" in stack

        if inside_dictionary:
            dictionary_records += 1

            record = {}

            for child in element:
                child_tag = local_tag(child.tag)
                record[child_tag] = (child.text or "").strip()

            if sample_printed < 3:
                print("DICTIONARY RECORD SAMPLE", sample_printed + 1)
                print(record)
                print("-" * 70)
                sample_printed += 1

            field_name = record.get(
                "nombre_campo", ""
            ).strip().lower()

            if field_name in target_fields:
                found.append({
                    "field": field_name,
                    "description": record.get(
                        "descripcion_campo", ""
                    ),
                    "label": record.get(
                        "label_campo_en", ""
                    ),
                    "original_label": record.get(
                        "label_campo", ""
                    )
                })

        # Clear only after processing the complete record.
        element.clear()

    stack.pop()

print("\nTotal dictionary records found:", dictionary_records)

result = pd.DataFrame(found)

if result.empty:
    print("\nNo matching fields found.")
    print("Check the sample dictionary records above.")
else:
    result = result.drop_duplicates(subset=["field"])

    print("\nMATCHING FIELD DEFINITIONS")
    print("=" * 70)

    for _, row in result.iterrows():
        print("\nFIELD:", row["field"])
        print("DESCRIPTION:", row["description"])
        print("ENGLISH LABEL:", row["label"])
        print("ORIGINAL LABEL:", row["original_label"])

    output_path = Path("reports/dictionary_field_definitions.csv")
    output_path.parent.mkdir(exist_ok=True)

    result.to_csv(output_path, index=False)

    print("\nDefinitions found:", len(result))
    print("Report saved:", output_path)

print("\nINVESTIGATION COMPLETED")
