# Role 6 — Final Purchase Intent Model Report

- **Selected Model:** Random Forest (`rf_d18_leaf30`)
- **Primary Metric:** PR-AUC (Validation Jan 2020)
- **Frozen Threshold (Validation Best F1):** `0.147915`
- **Artifact:** `reports/intent/final_pipeline.joblib` (`44.39 MB`, scikit-learn `1.6.1`)

## Validation Comparison (Jan 2020 — 192,366 sessions)

| Model | Train PR-AUC | Val PR-AUC | Val ROC-AUC | Val Best F1 | Precision | Recall |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| rf_d18_leaf30 | 0.3100 | 0.2249 | 0.6424 | 0.2850 | 0.2027 | 0.4801 |
| rf_d14_leaf40 | 0.2654 | 0.2238 | 0.6414 | 0.2848 | 0.2032 | 0.4759 |
| rf_d14_balanced | 0.2619 | 0.2210 | 0.6405 | 0.2836 | 0.1994 | 0.4907 |
| rf_d10_leaf50 | 0.2323 | 0.2175 | 0.6355 | 0.2809 | 0.1980 | 0.4831 |
| Baseline: Logistic Regression (log1p) | 0.1852 | 0.1909 | 0.6107 | 0.2613 | 0.1663 | 0.6100 |

## Final Test Evaluation (Feb 2020 — 179,226 sessions, Frozen Val Threshold)

| Model | Test PR-AUC | Test ROC-AUC | Test F1 | Precision | Recall | Accuracy |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Baseline: Logistic Regression (Role 5) | 0.1879 | 0.6174 | 0.2531 | 0.1592 | 0.6175 | 0.5484 |
| Final Random Forest (rf_d18_leaf30) | 0.2189 | 0.6479 | 0.2790 | 0.1949 | 0.4906 | 0.6857 |

## Top 5 Predictive Features (Gini Importance)

- `user_prior_sessions`: `0.1724`
- `avg_cart_price_at_first_cart_sec`: `0.1300`
- `seconds_to_first_cart`: `0.1078`
- `user_prior_purchase_sessions`: `0.0934`
- `max_viewed_price_before_cart`: `0.0761`
