/**
 * Team report data (REAL numbers, bundled as exact copies of the merged repo JSON files):
 *   - Role 3: reports/eda/funnel_summary.json
 *   - Role 4: reports/cart_analysis/cart_behavior_summary.json
 *   - Role 5: reports/intent_baseline/baseline_metrics.json + feature_columns.json
 *   - Role 6: reports/intent/intent_metrics.json
 *   - Data prep: data/processed/dataset_prep_summary.json
 */
import cartBehavior from '@/data/reports/cart_behavior_summary.json'
import baselineMetrics from '@/data/reports/baseline_metrics.json'
import featureColumns from '@/data/reports/feature_columns.json'
import datasetPrep from '@/data/reports/dataset_prep_summary.json'
import intentMetrics from '@/data/reports/intent_metrics.json'
import funnelSummary from '@/data/reports/funnel_summary.json'
import { settings } from './config'

export const DATA_PREP = {
  source: 'data/processed/dataset_prep_summary.json',
  rules: datasetPrep.cleaning_and_feature_rules,
  overall: datasetPrep.overall_funnel_all_valid_sessions,
  splits: [
    { key: 'train', label: 'Train', window: 'Oct 2 – Dec 31, 2019', ...datasetPrep.intent_datasets.train },
    { key: 'val', label: 'Validation', window: 'Jan 1 – Jan 31, 2020', ...datasetPrep.intent_datasets.val },
    { key: 'test', label: 'Test', window: 'Feb 1 – Feb 28, 2020', ...datasetPrep.intent_datasets.test },
  ],
  replay: {
    curatedSessions: datasetPrep.sqlite_database.curated_test_replay_sessions,
    events: datasetPrep.sqlite_database.replay_events_count,
  },
}

const VARIANT_LABELS = {
  no_class_weight: 'No class weight',
  balanced: 'Balanced class weight',
  log1p: 'log1p transform',
}

const selectedKey = baselineMetrics.selected
const sel = baselineMetrics.results[selectedKey]

export const BASELINE = {
  source: 'reports/intent_baseline/baseline_metrics.json',
  selected: selectedKey,
  selectedLabel: VARIANT_LABELS[selectedKey] ?? selectedKey,
  primaryMetric: baselineMetrics.primary_metric,
  rows: baselineMetrics.rows,
  intercept: baselineMetrics.intercept,
  sklearnVersion: baselineMetrics.sklearn_version,
  assumptions: baselineMetrics.assumptions,
  features: featureColumns.features,
  target: featureColumns.target,
  validation: {
    pr_auc: sel.pr_auc,
    roc_auc: sel.roc_auc,
    train_pr_auc: sel.train_pr_auc,
    f1: sel.at_best_f1.f1,
    precision: sel.at_best_f1.precision,
    recall: sel.at_best_f1.recall,
    threshold: sel.at_best_f1.threshold,
    at_05: sel['at_0.5'],
  },
  variants: Object.entries(baselineMetrics.results).map(([key, r]) => ({
    key,
    label: VARIANT_LABELS[key] ?? key,
    selected: key === selectedKey,
    train_pr_auc: r.train_pr_auc,
    pr_auc: r.pr_auc,
    roc_auc: r.roc_auc,
    best: r.at_best_f1,
    at05: r['at_0.5'],
  })),
  coefficients: [...baselineMetrics.coefficients].sort((a, b) => Math.abs(b.coefficient) - Math.abs(a.coefficient)),
  noSkillPrAuc: datasetPrep.intent_datasets.val.positive_rate_pct / 100,
}

const RF_LABELS = {
  rf_d18_leaf30: 'RF depth=18, leaf=30',
  rf_d14_leaf40: 'RF depth=14, leaf=40',
  rf_d14_balanced: 'RF depth=14, balanced',
  rf_d10_leaf50: 'RF depth=10, leaf=50',
}

const rfVal = intentMetrics.final_model.val
const rfTest = intentMetrics.final_model.test

export const ROLE6_MODEL = {
  status: 'available',
  statusLabel: `Selected · ${intentMetrics.selected_variant}`,
  source: 'reports/intent/intent_metrics.json',
  modelFamily: intentMetrics.model_family,
  selectedVariant: intentMetrics.selected_variant,
  selectedLabel: RF_LABELS[intentMetrics.selected_variant] ?? intentMetrics.selected_variant,
  threshold: intentMetrics.selected_threshold,
  artifactSizeMb: intentMetrics.artifact_size_mb,
  sklearnVersion: intentMetrics.sklearn_version,
  assumptions: intentMetrics.assumptions,
  validation: {
    train_pr_auc: rfVal.train_pr_auc,
    pr_auc: rfVal.pr_auc,
    roc_auc: rfVal.roc_auc,
    f1: rfVal.at_best_f1.f1,
    precision: rfVal.at_best_f1.precision,
    recall: rfVal.at_best_f1.recall,
    threshold: rfVal.at_best_f1.threshold,
  },
  test: {
    pr_auc: rfTest.pr_auc,
    roc_auc: rfTest.roc_auc,
    f1: rfTest.at_val_threshold.f1,
    precision: rfTest.at_val_threshold.precision,
    recall: rfTest.at_val_threshold.recall,
    accuracy: rfTest.at_val_threshold.accuracy,
    threshold: rfTest.at_val_threshold.threshold,
    confusionMatrix: rfTest.at_val_threshold.confusion_matrix,
  },
  baselineTest: intentMetrics.baseline_comparison?.test ?? null,
  candidates: Object.entries(intentMetrics.candidates_val)
    .map(([key, r]) => ({
      key,
      label: RF_LABELS[key] ?? key,
      selected: key === intentMetrics.selected_variant,
      train_pr_auc: r.train_pr_auc,
      pr_auc: r.pr_auc,
      roc_auc: r.roc_auc,
      best: r.at_best_f1,
      at05: r['at_0.5'],
    }))
    .sort((a, b) => b.pr_auc - a.pr_auc),
  importances: [...intentMetrics.feature_importances].sort((a, b) => b.importance - a.importance),
}

export const MODEL_ROWS = [
  {
    key: 'lr',
    name: 'Logistic Regression',
    role: 'Baseline — Role 5',
    status: 'available',
    split: 'Validation · Jan 2020',
    metrics: {
      pr_auc: BASELINE.validation.pr_auc,
      roc_auc: BASELINE.validation.roc_auc,
      f1: BASELINE.validation.f1,
      precision: BASELINE.validation.precision,
      recall: BASELINE.validation.recall,
    },
    threshold: BASELINE.validation.threshold,
  },
  {
    key: 'rf_val',
    name: 'Random Forest',
    role: `Final Model — Role 6 (${ROLE6_MODEL.selectedVariant})`,
    status: 'available',
    split: 'Validation · Jan 2020',
    metrics: {
      pr_auc: ROLE6_MODEL.validation.pr_auc,
      roc_auc: ROLE6_MODEL.validation.roc_auc,
      f1: ROLE6_MODEL.validation.f1,
      precision: ROLE6_MODEL.validation.precision,
      recall: ROLE6_MODEL.validation.recall,
    },
    threshold: ROLE6_MODEL.validation.threshold,
  },
  {
    key: 'rf_test',
    name: 'Random Forest (Final Test)',
    role: 'Single-shot Test — Frozen Val Threshold',
    status: 'available',
    split: 'Test · Feb 2020',
    metrics: {
      pr_auc: ROLE6_MODEL.test.pr_auc,
      roc_auc: ROLE6_MODEL.test.roc_auc,
      f1: ROLE6_MODEL.test.f1,
      precision: ROLE6_MODEL.test.precision,
      recall: ROLE6_MODEL.test.recall,
    },
    threshold: ROLE6_MODEL.test.threshold,
  },
]

export const METRIC_COLUMNS = [
  { key: 'pr_auc', label: 'PR-AUC' },
  { key: 'roc_auc', label: 'ROC-AUC' },
  { key: 'f1', label: 'F1' },
  { key: 'precision', label: 'Precision' },
  { key: 'recall', label: 'Recall' },
]

export const CART_BEHAVIOR = {
  source: 'reports/cart_analysis/cart_behavior_summary.json',
  meta: cartBehavior.meta,
  numeric: cartBehavior.pre_cart_behavior.numeric_comparison,
  flags: cartBehavior.pre_cart_behavior.flag_comparison,
  byBucket: {
    seconds_to_first_cart: cartBehavior.pre_cart_behavior.purchase_rate_by_seconds_to_first_cart,
    views_before_cart: cartBehavior.pre_cart_behavior.purchase_rate_by_views_before_cart,
    removes_before_cart: cartBehavior.pre_cart_behavior.purchase_rate_by_removes_before_cart,
    prior_purchase_sessions: cartBehavior.pre_cart_behavior.purchase_rate_by_prior_purchase_sessions,
    has_view: cartBehavior.pre_cart_behavior.purchase_rate_by_has_view,
    hour_utc: cartBehavior.pre_cart_behavior.purchase_rate_by_hour_utc.map((r) => ({
      bucket: String(r.hour).padStart(2, '0'),
      sessions: r.sessions,
      purchase_rate: r.purchase_rate,
    })),
    weekday_utc: cartBehavior.pre_cart_behavior.purchase_rate_by_weekday_utc.map((r) => ({
      bucket: r.weekday,
      sessions: r.sessions,
      purchase_rate: r.purchase_rate,
    })),
  },
  catalog: cartBehavior.catalog_and_brands,
  brand: cartBehavior.catalog_and_brands.brand_presence,
  priceBands: cartBehavior.price_band_cart_behavior,
}

export const ROLE3_FUNNEL = {
  status: 'available',
  statusLabel: `${funnelSummary.validation.checks_passed}/${funnelSummary.validation.checks_total} Checks Passed`,
  expectedPath: 'reports/eda/funnel_summary.json',
  dataset: funnelSummary.dataset,
  funnel: funnelSummary.funnel,
  dataQuality: funnelSummary.data_quality,
  validation: funnelSummary.validation,
}

export const REPORT_ENDPOINTS = {
  cartBehavior: '/api/reports/cart-behavior',
  funnel: '/api/reports/funnel',
  modelMetrics: '/api/reports/model-metrics',
}

const ENDPOINTS_ENABLED = String(import.meta.env.VITE_ENABLE_REPORT_ENDPOINTS ?? 'false').toLowerCase() === 'true'

export async function fetchReport(name, fallback = null) {
  if (!ENDPOINTS_ENABLED || settings.mode === 'mock' || !REPORT_ENDPOINTS[name]) return { source: 'bundled', data: fallback }
  try {
    const res = await fetch(`${settings.baseUrl}${REPORT_ENDPOINTS[name]}`, { headers: { Accept: 'application/json' } })
    if (!res.ok) return { source: 'bundled', data: fallback }
    return { source: 'api', data: await res.json() }
  } catch {
    return { source: 'bundled', data: fallback }
  }
}
