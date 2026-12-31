
import xml.etree.ElementTree as ET

xml_path = "datasets/raw/Relivio-dataset/DI_export_npl.xml"

print("RELIVIO - DESINVENTAR DATA MODEL")
print("--------------------------------")

for event, elem in ET.iterparse(xml_path, events=("end",)):

    if elem.tag == "TR":
        parent_section = None

        # Find the section containing this TR
        # The data model contains only one TR.
        if elem.find("version") is not None or elem.find("name") is not None:
            print("\nPossible data model record:")
            print(ET.tostring(elem, encoding="unicode"))

    if elem.tag == "datamodel":
        print("\nComplete DATAMODEL section:")
        print(ET.tostring(elem, encoding="unicode"))
        break

print("\nInvestigation completed.")
