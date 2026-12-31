# Relivio – BIPAD API Investigation Report

## 1. Objective

The purpose of this investigation was to examine the BIPAD Portal API and determine whether it provides useful disaster incident, resource, warehouse inventory and stock transaction data for the Relivio disaster resource allocation system.

API base URL: `https://bipadportal.gov.np/api/v1/`

## 2. API Accessibility

Tested five inventory/resource endpoints and one incident endpoint.

All six endpoints returned HTTP 200 with JSON responses in the tested requests.

| Endpoint | Purpose | Result |
|---|---|---|
| `incident/` | Disaster incident records | Accessible |
| `resource/` | Facilities and resource locations | Accessible |
| `inventory/` | Inventory quantities associated with resources | Accessible |
| `inventory-item/` | Inventory item definitions | Accessible |
| `inventory-stockin/` | Incoming stock transactions | Accessible |
| `inventory-stockout/` | Outgoing stock transfers | Accessible |

These tests establish that the endpoints are publicly readable for the requests tested. They do not establish that every API operation is public or that write operations are available.

## 3. Endpoint Structure

### 3.1 Incident

The incident endpoint provides fields including:

- Incident ID and title
- Ward and geographic coordinates
- Incident date and reporting date
- Hazard category
- Description and cause
- Loss information
- Verification and approval status

The first response returned 1,000 records.

### 3.2 Resource

The resource endpoint provides:

- Resource ID
- Resource type
- Facility name
- Description
- Geographic coordinates
- Ward
- Last modified date

The investigation retrieved 58,821 records by requesting pages until an empty page was returned.

### 3.3 Inventory

The inventory endpoint contains:

- Inventory record ID
- Item and item ID
- Quantity
- Unit information through the associated item
- Resource ID
- Created and modified dates
- Status and description

The first 1,000 records showed:

| Observation | Result |
|---|---:|
| Records inspected | 1,000 |
| Unique item types | 4 |
| Unique resources | 675 |
| Total recorded quantity | 241,146,202 |
| Minimum quantity | 0 |
| Maximum quantity | 43,184,410 |
| Median quantity | 15 |
| Records with multiple entries per resource | 209 resources |
| Maximum records per resource | 4 |

Item distribution:

| Item | Records |
|---|---:|
| Paracetamol | 424 |
| Rice | 270 |
| Noodles | 153 |
| Water | 153 |

All 1,000 inspected records had a null status.

The quantities vary considerably. Therefore, they should not automatically be interpreted as verified current available stock.

### 3.4 Inventory Item

The inventory-item endpoint provides item definitions, including:

- Item ID
- Item title
- Category
- Description
- Measurement unit
- Other item metadata

The endpoint returned 809 records in its first response.

### 3.5 Stock-in

The stock-in endpoint records incoming inventory transactions.

Available fields include:

- Transaction ID
- Resource
- Item ID
- Quantity
- Transaction date
- Expiry date
- Reference number
- Remarks
- Created and modified dates

First 1,000 records inspected:

| Observation | Result |
|---|---:|
| Records inspected | 1,000 |
| Unique item IDs | 188 |
| Total recorded quantity | 106,191 |
| Unique resources | 54 |

### 3.6 Stock-out

The stock-out endpoint records outgoing inventory transfers.

Available fields include:

- Transaction ID
- Source resource
- Destination resource
- Item ID
- Quantity
- Transaction date
- Expiry date
- Reference number
- Remarks

All available records were retrieved:

| Observation | Result |
|---|---:|
| Total records | 277 |
| Total recorded quantity | 24,172 |
| Unique item IDs | 111 |
| Unique source resources | 58 |
| Unique destination resources | 70 |

This endpoint is particularly relevant because it identifies transfers between facilities.

## 4. Data Consistency Investigation

The item identifiers from the first 1,000 records of the inventory and stock transaction endpoints were compared.

| Comparison | Matching item IDs |
|---|---:|
| Inventory and stock-in | 0 |
| Inventory and stock-out | 1 |
| Stock-in and stock-out | 57 |

The first 1,000 inventory records contained only four item IDs, while the stock-in and stock-out records contained considerably more.

This indicates that the inspected records cannot currently be combined confidently to reconstruct warehouse stock balances.

The investigation does not establish the reason for the mismatch. Further investigation of pagination, record relationships, API filters and data completeness would be needed.

## 5. API Pagination Issue

The API responses included a very large `count` value and a `next` URL even when an endpoint returned an empty page.

Therefore, the reported count and next-page field should not be trusted as accurate indicators of the actual number of records.

For the resource endpoint, actual records were counted by retrieving pages until an empty results list was returned.

Further API retrieval should include appropriate error handling, timeouts and pagination checks.

## 6. Implications for Relivio

The BIPAD API can potentially support several parts of Relivio:

1. **Disaster information:** Incident records can provide real disaster examples and geographic context.
2. **Resource locations:** Resource records can help identify real facilities and their locations.
3. **Inventory structure:** Inventory and inventory-item endpoints demonstrate how warehouse items and quantities are represented.
4. **Stock movement:** Stock-in and stock-out records provide examples of incoming and outgoing resource transactions.
5. **Allocation experiments:** Real facility locations and transaction examples can inform the design of allocation scenarios.

However, the inspected API data is not yet sufficient to establish reliable real-time warehouse stock availability or reconstruct complete stock balances.

For the initial optimisation experiments, Relivio should use clearly labelled simulated warehouse stock, demand and vehicle-capacity scenarios. BIPAD data can inform realistic facility locations, item categories and transaction examples.

Simulated values must be distinguished from actual BIPAD records.

## 7. Limitations and Further Work

The following issues remain:

- Current inventory availability has not been verified.
- Inventory and stock transaction item identifiers have limited overlap.
- Completeness of stock-in and stock-out records has not been established.
- The meaning and reliability of inventory status fields require further investigation.
- API pagination metadata appears unreliable.
- API write permissions and authentication requirements have not been tested.
- Vehicle capacities and transportation availability are not established by this investigation.

## 8. Conclusion

The BIPAD API provides useful publicly readable disaster incident, resource location, inventory and stock transaction data through the tested endpoints.

It is a valuable potential data source for Relivio. However, due to the observed identifier inconsistencies and uncertainty about current stock balances, the API should not yet be treated as a reliable real-time warehouse inventory source.

Relivio will use BIPAD as a source of real-world disaster and resource context, while using transparent simulated inventory and transportation constraints for controlled optimisation and evaluation experiments.

**Investigation status:** Initial API exploration completed. Data consistency and stock availability require further validation.