
import pulp


# =====================================================
# RELIVIO - INITIAL MILP DISASTER RESOURCE ALLOCATION
# =====================================================

# 1. Define entities
warehouses = ["Warehouse_A", "Warehouse_B"]

locations = ["Location_1", "Location_2", "Location_3"]

resources = ["Water", "Food", "Medicine", "Blankets"]


# 2. Warehouse stock
stock = {
    ("Warehouse_A", "Water"): 20000,
    ("Warehouse_A", "Food"): 1000,
    ("Warehouse_A", "Medicine"): 100,
    ("Warehouse_A", "Blankets"): 500,

    ("Warehouse_B", "Water"): 15000,
    ("Warehouse_B", "Food"): 800,
    ("Warehouse_B", "Medicine"): 80,
    ("Warehouse_B", "Blankets"): 400
}


# 3. Estimated demand
demand = {
    ("Location_1", "Water"): 18000,
    ("Location_1", "Food"): 600,
    ("Location_1", "Medicine"): 60,
    ("Location_1", "Blankets"): 400,

    ("Location_2", "Water"): 12000,
    ("Location_2", "Food"): 500,
    ("Location_2", "Medicine"): 50,
    ("Location_2", "Blankets"): 300,

    ("Location_3", "Water"): 10000,
    ("Location_3", "Food"): 400,
    ("Location_3", "Medicine"): 40,
    ("Location_3", "Blankets"): 250
}


# 4. Location urgency
urgency = {
    "Location_1": 3,
    "Location_2": 2,
    "Location_3": 1
}


# 5. Resource importance
resource_weights = {
    "Water": 5,
    "Food": 4,
    "Medicine": 5,
    "Blankets": 2
}


# 6. Transportation assumptions
vehicle_capacity = 5000  # kg per trip

max_trips_per_warehouse = {
    "Warehouse_A": 3,
    "Warehouse_B": 3
}

# Approximate transport weight per resource unit.
# These are illustrative simulation assumptions.
unit_transport_weight = {
    "Water": 1.0,      # 1 litre approximately 1 kg
    "Food": 1.0,       # 1 kg
    "Medicine": 0.1,   # 0.1 kg per simulated package
    "Blankets": 2.0    # 2 kg per simulated blanket
}


# 7. Create MILP problem
model = pulp.LpProblem(
    "Relivio_Resource_Allocation",
    pulp.LpMinimize
)


# 8. Decision variables


# 8. Decision variables

allocation = pulp.LpVariable.dicts(
    "Allocation",
    (warehouses, locations, resources),
    lowBound=0,
    cat=pulp.LpInteger
)

unmet = pulp.LpVariable.dicts(
    "Unmet",
    (locations, resources),
    lowBound=0,
    cat=pulp.LpInteger
)

trips = pulp.LpVariable.dicts(
    "Trips",
    (warehouses, locations),
    lowBound=0,
    cat=pulp.LpInteger
)


# 9. Objective function
# Minimise weighted proportion of unmet demand.
# Normalisation prevents water litres from dominating
# simply because water quantities use larger numbers.

model += pulp.lpSum(
    (
        urgency[location]
        * resource_weights[resource]
        / demand[(location, resource)]
    )
    * unmet[location][resource]

    for location in locations
    for resource in resources
)


# 10. Demand constraints
for location in locations:
    for resource in resources:

        model += (
            pulp.lpSum(
                allocation[warehouse][location][resource]
                for warehouse in warehouses
            )
            + unmet[location][resource]
            == demand[(location, resource)],
            f"Demand_{location}_{resource}"
        )


# 11. Warehouse stock constraints
for warehouse in warehouses:
    for resource in resources:

        model += (
            pulp.lpSum(
                allocation[warehouse][location][resource]
                for location in locations
            )
            <= stock[(warehouse, resource)],
            f"Stock_{warehouse}_{resource}"
        )


# 12. Transportation capacity per route
for warehouse in warehouses:
    for location in locations:

        model += (
            pulp.lpSum(
                allocation[warehouse][location][resource]
                * unit_transport_weight[resource]
                for resource in resources
            )
            <= vehicle_capacity * trips[warehouse][location],
            f"VehicleCapacity_{warehouse}_{location}"
        )


# 13. Maximum available trips per warehouse
for warehouse in warehouses:

    model += (
        pulp.lpSum(
            trips[warehouse][location]
            for location in locations
        )
        <= max_trips_per_warehouse[warehouse],
        f"MaxTrips_{warehouse}"
    )


# 14. Solve using HiGHS
solver = pulp.HiGHS(msg=False)

model.solve(solver)


# 15. Display results
print("\nRELIVIO OPTIMISATION RESULTS")
print("=" * 55)

print("Solver:", solver.name)
print("Status:", pulp.LpStatus[model.status])

if pulp.LpStatus[model.status] == "Optimal":

    print("\nObjective value:", round(pulp.value(model.objective), 4))

    print("\nRESOURCE ALLOCATIONS")
    print("-" * 55)

    for warehouse in warehouses:
        for location in locations:
            for resource in resources:

                quantity = pulp.value(
                    allocation[warehouse][location][resource]
                )

                if quantity > 0:
                    print(
                        f"{warehouse} -> {location} | "
                        f"{resource}: {quantity:.0f}"
                    )

    print("\nUNMET DEMAND")
    print("-" * 55)

    for location in locations:
        for resource in resources:

            quantity = pulp.value(
                unmet[location][resource]
            )

            if quantity > 0:
                print(
                    f"{location} | {resource}: {quantity:.0f}"
                )

    print("\nVEHICLE TRIPS")
    print("-" * 55)

    for warehouse in warehouses:
        for location in locations:

            quantity = pulp.value(
                trips[warehouse][location]
            )

            if quantity > 0:
                print(
                    f"{warehouse} -> {location}: "
                    f"{quantity:.0f} trips"
                )

    print("\nRESOURCE FULFILMENT")
    print("-" * 55)

    for resource in resources:

        total_demand = sum(
            demand[(location, resource)]
            for location in locations
        )

        total_unmet = sum(
            pulp.value(unmet[location][resource])
            for location in locations
        )

        fulfilled = total_demand - total_unmet

        percentage = (fulfilled / total_demand) * 100

        print(
            f"{resource}: {fulfilled:.0f}/{total_demand:.0f} "
            f"({percentage:.2f}%)"
        )

    print("\nOPTIMISATION COMPLETED SUCCESSFULLY")

else:
    print("\nNo optimal solution found.")
    print("Check the model constraints and solver output.")
