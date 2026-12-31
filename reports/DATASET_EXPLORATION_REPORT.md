\# RELIVIO – DesInventar Dataset Exploration and Preprocessing Report



\## 1. Introduction



This report documents the exploration, data-quality investigation, preprocessing decisions, and initial machine-learning experiments conducted on the DesInventar disaster dataset for the Relivio project.



The purpose of this investigation is to determine whether the dataset is suitable for estimating the number of people affected by disasters in Nepal and to identify reliable input features for an initial prediction model.



\## 2. Dataset Overview



\*\*Source:\*\* DesInventar Nepal dataset  

\*\*Raw file:\*\* `DI\_export\_npl.xml`  

\*\*Processed file:\*\* `datasets/processed/desinventar\_joined.csv`



The original dataset was provided in XML format. It contains multiple sections, including:



\- `fichas`: Main disaster-event records.

\- `extension`: Supplementary disaster-impact and loss information.

\- `diccionario`: Definitions of supplementary fields.



The XML sections were parsed and joined using their corresponding identifiers rather than relying on row order.



| Dataset component | Records |

|---|---:|

| Main event records (`fichas`) | 24,257 |

| Supplementary records (`extension`) | 24,257 |

| Dictionary fields | 152 |

| Final joined dataset | 24,257 rows |

| Final dataset columns | 217 |



The join produced 24,257 records with 217 columns.



\## 3. Data Integrity Investigation



Several checks were performed to investigate duplicate records and identifier consistency.



\### 3.1 Duplicate checks



| Check | Result |

|---|---:|

| Exact duplicate rows | 0 |

| Duplicate `clave` values | 0 |

| Duplicate `clave\_ext` values | 0 |

| Duplicate `uu\_id` values | 0 |

| Duplicate `serial` values | 107 |



The `serial` field is not a reliable unique identifier because some values are reused.



\### 3.2 Suspicious duplicate records



Seven suspicious record pairs were investigated by comparing their substantive fields.



Some pairs were almost identical, while others contained differences in location, cause, comments, or reported losses.



Four pairs were considered strong duplicate candidates, but none were automatically deleted because their original event relationships could not be conclusively established.



Other records appeared to describe related events or consolidated disaster reports.



\*\*Decision:\*\* Retain the records for now. Do not remove records based only on repeated serial numbers or similar event descriptions.



\## 4. Missing-Value Analysis



The final dataset contains 217 columns.



| Missing-value category | Number of columns |

|---|---:|

| Completely empty | 149 |

| Partially missing | 11 |

| No missing values | 57 |



\### 4.1 Important partially missing fields



| Field | Missing records | Missing percentage |

|---|---:|---:|

| `magnitud2` | 24,036 | 99.09% |

| `otros` | 22,657 | 93.40% |

| `descausa` | 9,974 | 41.12% |

| `di\_comments` | 9,963 | 41.07% |

| `lugar` | 8,507 | 35.07% |

| `name2` | 4,804 | 19.80% |

| `level2` | 4,115 | 16.96% |

| `causa` | 755 | 3.11% |

| `fechapor` | 124 | 0.51% |

| `fechafec` | 118 | 0.49% |

| `fuentes` | 16 | 0.07% |



Important candidate fields such as `afectados`, `evento`, `name1`, `fechano`, and `fechames` have no missing values.



\### 4.2 Dictionary investigation



The dataset dictionary contains 152 supplementary field definitions.



All 152 dictionary fields were matched with columns in the joined dataset. However, only five of these fields contained any recorded values:



\- `ADDITIONAL\_LOSS\_FROM\_FIRE`

\- `COW\_SHED`

\- `GRAINS\_IN\_QUINTAL`

\- `MEN\_DEAD`

\- `WOMEN\_DEAD`



The remaining 147 fields were completely empty.



These supplementary fields generally describe additional disaster impacts and losses. They are not suitable as initial prediction inputs because many are unavailable or recorded after an event.



\## 5. Target Variable Investigation



The initial prediction target selected for Relivio is:



\*\*`afectados` – Number of people affected.\*\*



The field contains no missing values, but its distribution requires careful consideration.



\### 5.1 Target distribution



| Measurement | Result |

|---|---:|

| Total records | 24,257 |

| Records with zero affected people | 16,735 |

| Records with positive affected people | 7,522 |

| Records with negative values | 0 |

| Mean | 284.78 |

| Median | 0 |

| 75th percentile | 5 |

| 90th percentile | 125 |

| 95th percentile | 421.2 |

| 99th percentile | 2,989.92 |

| Maximum | 400,000 |



Approximately 69% of records have a target value of zero, while approximately 31% have a positive value.



The distribution is highly right-skewed, with a small number of records containing very large affected-population values.



\### 5.2 Investigation of zero values



The related field `hay\_afectados` was investigated to understand the zero values.



| `hay\_afectados` value | Number of records |

|---|---:|

| 0 | 16,048 |

| -1 | 8,209 |



Among the 8,209 records with `hay\_afectados = -1`, 7,522 have a positive `afectados` value and 687 have zero.



The 687 zero-target records were investigated further. Some comments explicitly mention that people were affected but that the number was not recorded.



The 16,048 records with both `afectados = 0` and `hay\_afectados = 0` were also sampled. Some comments describe human impacts, deaths, or affected families, while others describe property or agricultural losses.



Therefore, the two fields alone do not establish that every zero represents a confirmed absence of human impact.



\*\*Decision for initial modelling:\*\*



Use records where `afectados > 0` for the first regression experiment.



This gives an initial modelling dataset of 7,522 records.



The initial task is therefore to estimate the magnitude of recorded positive human impacts, not to predict whether a disaster will affect people at all.



The zero-valued records are retained in the original dataset and are not permanently deleted.



\## 6. Disaster Category Analysis



The complete dataset contains 29 disaster categories.



Among the 7,522 records with positive affected-population values, the most common categories are:



| Disaster category | Positive records |

|---|---:|

| FIRE | 2,247 |

| FLOOD | 1,711 |

| LANDSLIDE | 1,554 |

| EPIDEMIC | 1,223 |

| THUNDERSTORM | 154 |

| STRONG WIND | 127 |

| STRUCT.COLLAPSE | 107 |

| EARTHQUAKE | 103 |



The four most frequent categories account for approximately 89.5% of the positive-impact records.



All 29 categories are retained in the original dataset. Rare categories will be monitored during model evaluation.



For initial categorical modelling, `OneHotEncoder(handle\_unknown="ignore")` is used so that previously unseen categories do not cause prediction errors.



\## 7. Geographical Analysis



The dataset contains geographical and administrative fields, including:



\- `name0`: Region.

\- `name1`: District.

\- `name2`: Lower-level administrative location.

\- `latitude`: Latitude.

\- `longitude`: Longitude.



\### 7.1 Coordinate investigation



All 24,257 records have:



\- Latitude = 0

\- Longitude = 0



There are no non-zero coordinate values.



\*\*Decision:\*\* Latitude and longitude are excluded from the initial machine-learning model because they do not contain usable geographical information.



\### 7.2 District information



The dataset contains 75 unique districts, with no missing values in `name1`.



All 75 districts have at least one positive-impact record.



The most frequently represented districts in the positive-impact dataset include:



| District | Positive records |

|---|---:|

| Saptari | 341 |

| Morang | 254 |

| Sunsari | 249 |

| Jhapa | 215 |

| Rautahat | 215 |

| Kathmandu | 201 |

| Makwanpur | 197 |

| Siraha | 178 |

| Dhading | 167 |

| Sarlahi | 164 |



The `name2` field has 19.80% missing values.



\*\*Decision:\*\* Use `name1` as the initial geographical input feature. Retain `name2` for possible future investigation, but exclude it from the first model.



Historical administrative boundaries and region names may differ from current administrative arrangements. This will be considered when interpreting model outputs.



\## 8. Date and Time Investigation



The following date-related fields were investigated.



| Field | Findings |

|---|---|

| `fechano` | 43 unique years, from 1971 to 2013 |

| `fechames` | 12 unique months |

| `fechadia` | 1,164 records contain day value 0 |

| `fechafec` | 118 missing values; parsed dates frequently disagree with event year and month |

| `fechapor` | Reporter names or initials; 124 missing values |



The most frequently recorded months are July, August, April, September, and May.



The `fechafec` field produced substantial inconsistencies when compared with `fechano` and `fechames`. Its meaning and date formatting could not be reliably established.



\*\*Decision:\*\*



\- Retain `fechames` as an initial candidate input.

\- Exclude `fechadia` because of the zero-day values.

\- Exclude `fechafec` because of date inconsistencies.

\- Exclude `fechapor` because it represents reporting metadata.

\- Initially exclude `fechano` to test whether the model can generalise without relying on historical year patterns. Its value can be evaluated separately later.



\## 9. Initial Feature Selection



The initial prediction point is defined as follows:



A disaster has been identified and reported, and its disaster category, district, and month are known. The model estimates the number of people affected before the impact magnitude has been reliably quantified.



\### 9.1 Target



`afectados`



\### 9.2 Initial input features



| Feature | Reason for inclusion |

|---|---|

| `evento` | Identifies the disaster category |

| `name1` | Provides district-level geographical information |

| `fechames` | Provides the month in which the disaster occurred |



\### 9.3 Excluded features



| Feature | Reason for exclusion |

|---|---|

| `hay\_afectados` | Directly related to the target and may introduce leakage |

| `latitude`, `longitude` | All values are zero |

| `name2` | 19.80% missing |

| `causa` | Availability at prediction time has not been established |

| `descausa` | Narrative field with substantial missingness |

| `di\_comments` | Narrative field that may contain post-event outcomes |

| `magnitud2` | 99.09% missing and inconsistent measurement formats |

| `fechadia` | Contains zero-day values |

| `fechafec` | Date inconsistencies |

| `fechapor` | Reporting metadata |

| `fechano` | Excluded from the initial model to test generalisation across years |



These are initial modelling decisions and may be revised if further investigation establishes that additional features are reliable and available at the prediction point.



\## 10. Initial Machine-Learning Experiments



An initial regression experiment was conducted using the 7,522 positive-impact records.



The data was divided chronologically:



| Dataset | Year range | Records |

|---|---|---:|

| Training | 1971–2005 | 3,903 |

| Testing | 2006–2013 | 3,619 |



This is a chronological evaluation, but event-level independence has not yet been verified.



\### 10.1 Baseline models



Two simple baselines were tested.



| Baseline | MAE | RMSE | R² |

|---|---:|---:|---:|

| Median prediction | 594.22 | 9,674.22 | -0.0027 |

| Mean prediction | 1,533.34 | 9,682.73 | -0.0045 |



The median baseline performed better than the mean baseline.



\### 10.2 Random Forest experiment



A Random Forest regression model was trained using:



\- `evento`

\- `name1`

\- `fechames`



The preprocessing pipeline used categorical encoding with `OneHotEncoder(handle\_unknown="ignore")`.



The Random Forest configuration included:



\- 300 estimators.

\- Minimum samples per leaf: 5.

\- Random state: 42.



Two target approaches were tested.



| Model | MAE | RMSE | R² |

|---|---:|---:|---:|

| Random Forest with original target | 1,153.19 | 9,763.41 | -0.0213 |

| Random Forest with log-transformed target | 590.94 | 9,666.18 | -0.0010 |



The log-transformed model performed slightly better than the median baseline, but the improvement was very small.



The negative R² indicates that the model has not yet demonstrated strong predictive performance.



\### 10.3 Error analysis



The log-transformed Random Forest model tends to underpredict large affected-population values.



For test records with more than 1,000 affected people:



\- Number of records: 190

\- Average actual value: approximately 9,671.76

\- Average predicted value: approximately 199.96

\- MAE: approximately 9,471.80



This demonstrates that the model struggles to estimate extreme disaster impacts.



Large target values should not simply be removed or capped to improve evaluation scores.



\*\*Current conclusion:\*\* The initial model is a baseline experiment, not a successful final prediction model. More investigation and improved evaluation are required.



\## 11. Data Preprocessing Decisions



The following decisions have been made for the initial modelling stage:



1\. Preserve the original XML dataset.

2\. Use the joined CSV as the working dataset.

3\. Retain all original disaster records.

4\. Do not delete records based only on repeated serial numbers.

5\. Use `afectados > 0` for the initial positive-impact regression experiment.

6\. Exclude unusable latitude and longitude columns.

7\. Use `evento`, `name1`, and `fechames` as initial input features.

8\. Exclude target-related and potentially post-event fields to reduce leakage.

9\. Use categorical encoding that can handle unseen categories.

10\. Apply log transformation to the target as one experimental approach.

11\. Preserve extreme values and report their effect on model performance.



\## 12. Current Limitations



The investigation has identified several limitations:



\- A large proportion of records contain zero affected-population values whose meaning is not fully established.

\- The target distribution is highly skewed.

\- A small number of records contain extremely large values.

\- Some suspicious duplicate or related-event records require source-level verification.

\- All geographical coordinates are zero.

\- Several potentially useful fields contain substantial missing values.

\- The meaning of some administrative and date-related fields remains uncertain.

\- The initial chronological split does not yet establish that related records from the same disaster event are separated.

\- The initial Random Forest model provides only a very small improvement over the median baseline.

\- Historical disaster records may not represent current disaster-reporting conditions.



These limitations will be considered during model development and evaluation.



\## 13. Next Steps



The following tasks remain:



1\. Investigate reliable event identifiers or event-grouping methods to support event-based evaluation.

2\. Develop a more robust temporal evaluation using unseen disaster events.

3\. Compare the baseline and machine-learning models under the same evaluation conditions.

4\. Investigate alternative models and target transformations without hiding poor performance.

5\. Finalise the prediction target and input-feature availability assumptions.

6\. Establish separate, justified planning assumptions for water, food, medicine, and blankets.

7\. Integrate the prediction component with the optimisation component.

8\. Evaluate the complete Relivio pipeline using controlled disaster-response scenarios.



\## 14. Conclusion



The DesInventar dataset has been successfully parsed, joined, and investigated. Its structure, missing values, duplicate identifiers, target distribution, disaster categories, geographical information, date fields, and initial machine-learning performance have been examined.



The investigation identified `afectados` as a possible prediction target and `evento`, `name1`, and `fechames` as initial input features.



The first regression experiments show that predicting affected-population magnitude is challenging, particularly for extreme disaster events. The current model is therefore treated as an initial baseline rather than a final solution.



The findings provide a foundation for improving the prediction methodology, conducting event-based evaluation, and connecting the machine-learning component with Relivio's disaster-resource optimisation workflow.



\---



\*\*Project:\*\* Relivio – An Intelligent and Dynamic Disaster Resource Allocation System Using Machine Learning and Adaptive Optimisation



\*\*Dataset investigated:\*\* DesInventar Nepal



\*\*Report status:\*\* Initial dataset exploration and baseline investigation completed; further model evaluation and refinement pending.

