# DealMind-AI - Data Quality Report

Scope: raw data (20,692,840 rows, 2019-10-01 to 2020-02-29 UTC) unless stated otherwise.

## 1. Missing Values

| Feature | Missing Count | Missing Percentage |
|---|---:|---:|
| category_code | 20,339,246 | 98.29% |
| brand | 8,757,117 | 42.32% |

Rows with a null/empty `user_session`: 4,598 (excluded from the funnel).

## 2. Exact Duplicate Rows (retained, not deleted)

Total extra duplicate rows: 1,109,098 (89.4% in remove_from_cart)

| Event Type | Extra Duplicate Rows | Duplicate Groups |
|---|---:|---:|
| remove_from_cart | 991,820 | 953,388 |
| cart | 115,342 | 90,502 |
| view | 1,031 | 969 |
| purchase | 905 | 903 |

## 3. Price Anomalies

- Zero-price rows: 104,157 (by event type: {'cart': 49370, 'purchase': 1, 'remove_from_cart': 24296, 'view': 30490})
- Negative-price rows: 131 (by event type: {'purchase': 126, 'remove_from_cart': 3, 'view': 2})
- Price range: -79.37 to 327.78
- Negative-price purchase rows (valid sessions): 126; zero-price purchase rows: 1
- The cause of negative prices is not established by the data; they are reported as recorded and kept separate (signed vs positive-only totals and AOV).

## 4. Session Quality

- Multi-user session IDs excluded: 272
- Null/empty session rows excluded: 4,598

## 5. Notes

- Duplicates are counted but not removed; any removal should be a documented decision.
- Missing values do not by themselves make a record invalid.
- Reconciliation: 43/43 checks match the approved audit reports.
