\# Relivio – Resource Planning Assumptions



\## 1. Purpose



This document defines initial resource-planning parameters for Relivio, a disaster resource allocation system for Nepal.



These parameters estimate the quantities of relief resources required for a given affected population and assistance period.



They are planning assumptions for simulation and optimisation, not fixed requirements for every disaster. Actual requirements should be adjusted according to local conditions, needs assessments, climate, available resources and humanitarian guidance.



\## 2. Resource Planning Parameters



\### 2.1 Water



\*\*Planning reference:\*\* 15 litres per person per day.



The Sphere Handbook identifies 15 litres per person per day as an established minimum planning quantity for drinking, household activities and personal hygiene. WHO also recommends providing at least 15 litres per person per day as soon as possible during emergencies.



Formula:



`Water demand (litres) = Affected population × 15 × Assistance days`



For 1,000 people over 3 days:



`1,000 × 15 × 3 = 45,000 litres`



\*\*Important:\*\* In an acute emergency, a temporary lower quantity may be necessary, but the system should allow this parameter to be adjusted according to the emergency context.



\### 2.2 Food



\*\*Planning reference:\*\* 2,100 kilocalories per person per day.



WFP's general food-assistance planning guidance uses 2,100 kcal per person per day as an average minimum energy requirement for a typical population in a warm climate undertaking light physical activity.



Formula:



`Food energy demand (kcal) = Affected population × 2,100 × Assistance days`



For 1,000 people over 3 days:



`1,000 × 2,100 × 3 = 6,300,000 kcal`



The required food weight cannot be determined from calories alone. It depends on the food basket, including the types and nutritional energy values of the food supplied.



For implementation, Relivio should use a configurable food-basket conversion rather than assuming a universal kilogram quantity.



\### 2.3 Medicine



\*\*Planning approach:\*\* Needs-based medical supply estimation.



The previous assumption of one medicine package per ten people is removed because medicine requirements vary according to health conditions, disaster type, population characteristics and available healthcare services.



WHO's Interagency Emergency Health Kit (IEHK) 2024 is designed around defined populations, healthcare settings and assistance periods. Its basic module is designed for an outreach population of 1,000 people over approximately three months, while its supplementary module is designed for larger hospital-level requirements.



For Relivio:



\- Medicine requirements should be configurable by medical supply category.

\- Requirements should be based on a defined health-needs scenario.

\- The system should not calculate clinical doses or prescribe treatment.

\- Simulated medicine quantities must be clearly identified as simulation inputs.



No universal medicine-per-person ratio will be assumed.



\### 2.4 Blankets



\*\*Planning reference:\*\* At least one blanket and bedding set per person.



Sphere's household-item guidance specifies a minimum of one blanket and bedding per person. Additional blankets or ground insulation may be necessary in cold climates.



For the initial Relivio simulation, use one blanket per affected person.



Formula:



`Blanket demand = Affected population × 1`



For 1,000 people:



`1,000 × 1 = 1,000 blankets`



The system should allow additional quantities to be configured for cold-weather scenarios.



\## 3. Example Planning Scenario



Assume a disaster affects 1,000 people and relief is planned for three days.



| Resource | Planning parameter | Estimated requirement |

|---|---|---:|

| Water | 15 litres/person/day | 45,000 litres |

| Food | 2,100 kcal/person/day | 6,300,000 kcal |

| Medicine | Needs-based | Scenario-dependent |

| Blankets | 1 per person | 1,000 blankets |



These are estimated requirements before considering warehouse availability, transportation capacity, stock limitations or distribution losses.



\## 4. How These Assumptions Will Be Used in Relivio



The resource-planning parameters will be used by the optimisation component.



The intended process is:



1\. Obtain or estimate the affected population.

2\. Select the assistance duration.

3\. Calculate estimated demand for each resource.

4\. Compare estimated demand with available warehouse stock.

5\. Consider transportation capacity.

6\. Optimise the allocation of available resources.

7\. Report unmet demand and explain allocation decisions.



All planning parameters should be configurable so that different disaster scenarios can be tested.



\## 5. Limitations



\- These are general planning references, not Nepal-specific official distribution rules.

\- Water requirements vary according to climate, health conditions, sanitation and the emergency phase.

\- Food requirements depend on the composition and nutritional value of the food basket.

\- Medicine quantities require health-needs assessment and qualified healthcare input.

\- Blanket requirements may increase in cold climates.

\- The initial system will use simulated demand and clearly labelled planning assumptions where verified operational data is unavailable.



\## 6. References



1\. Sphere Association. \*The Sphere Handbook – Humanitarian Charter and Minimum Standards in Humanitarian Response\*.  

&#x20;  https://spherestandards.org/handbook/



2\. World Health Organization. \*Humanitarian Emergencies – Water, Sanitation and Health\*.  

&#x20;  https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/environmental-health-in-emergencies/humanitarian-emergencies



3\. World Food Programme / UNHCR. \*Joint Assessment Mission Guidelines – Planning for General Rations\*.  

&#x20;  https://wfp-unhcr-hub.org/



4\. World Health Organization. \*Interagency Emergency Health Kit 2024\*.  

&#x20;  https://www.who.int/emergencies/emergency-health-kits/interagency-emergency-health-kit



5\. Sphere Association. \*Shelter and Settlement – Household Items Standard\*.  

&#x20;  https://handbook.spherestandards.org/



\## 7. Conclusion



Relivio will initially use configurable humanitarian planning parameters to estimate water, food, medicine and blanket requirements.



These estimates will provide the demand inputs for the resource allocation optimisation model. They will remain adjustable and will be evaluated through simulated disaster scenarios.

