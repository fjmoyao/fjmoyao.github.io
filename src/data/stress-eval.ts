import type { Lang } from '../i18n';

/**
 * Held-out test results (355 Reddit posts: 175 without stress, 180 with stress).
 * Source: notebooks/exploratory/model_eval_all.ipynb and llm_eval.ipynb plus
 * images/llama3*.png in github.com/fjmoyao/depression_detection.
 */
export const NEGATIVES = 175;
export const POSITIVES = 180;

export interface ModelResult { id: string; name: Record<Lang, string>; falseAlarms: number; missed: number }

export const results: ModelResult[] = [
  { id: 'llama', name: { es: 'Llama 3 con un prompt', en: 'Llama 3 with a prompt' }, falseAlarms: 123, missed: 1 },
  { id: 'llama-examples', name: { es: 'Llama 3 con ejemplos', en: 'Llama 3 with examples' }, falseAlarms: 119, missed: 1 },
  { id: 'roberta', name: { es: 'RoBERTa ajustado', en: 'Fine-tuned RoBERTa' }, falseAlarms: 40, missed: 26 },
  { id: 'svm', name: { es: 'SVM lineal sobre embeddings', en: 'Linear SVM on embeddings' }, falseAlarms: 39, missed: 27 },
];

export function scores(m: Pick<ModelResult, 'falseAlarms' | 'missed'>) {
  const tp = POSITIVES - m.missed;
  const precision = tp / (tp + m.falseAlarms);
  const recall = tp / POSITIVES;
  return { precision, recall, f1: (2 * precision * recall) / (precision + recall) };
}

/** Ways of turning each post into numbers, in the order used by `classic`. */
export const features: Record<Lang, string>[] = [
  { es: 'Variables manuales', en: 'Manual features' },
  { es: 'TF-IDF', en: 'TF-IDF' },
  { es: 'MPNet', en: 'MPNet' },
  { es: 'DistilRoBERTa', en: 'DistilRoBERTa' },
];

type Counts = [falseAlarms: number, missed: number];
/** Classic models on the same 355 posts, from model_eval_all.ipynb; best F1 first. */
export const classic: { name: Record<Lang, string>; counts: Counts[] }[] = [
  { name: { es: 'SVM lineal', en: 'Linear SVM' }, counts: [[129, 12], [70, 27], [45, 42], [39, 27]] },
  { name: { es: 'LightGBM', en: 'LightGBM' }, counts: [[142, 12], [57, 49], [53, 36], [40, 27]] },
  { name: { es: 'Regresión logística', en: 'Logistic regression' }, counts: [[120, 17], [64, 29], [43, 40], [39, 29]] },
  { name: { es: 'XGBoost', en: 'XGBoost' }, counts: [[140, 13], [103, 30], [47, 37], [46, 29]] },
  { name: { es: 'Random forest', en: 'Random forest' }, counts: [[88, 40], [71, 40], [53, 42], [47, 29]] },
  { name: { es: 'Naive Bayes', en: 'Naive Bayes' }, counts: [[89, 35], [69, 53], [61, 42], [53, 36]] },
  { name: { es: 'KNN', en: 'KNN' }, counts: [[79, 61], [78, 62], [79, 37], [73, 26]] },
];
