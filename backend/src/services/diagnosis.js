import { Content } from '../models/content.js';

const load = async (set) => (await Content.find({ set }).sort({ order: 1 })).map((i) => i.data);
const count = (list = [], chosen) => list.filter((x) => chosen.includes(x)).length;

// Same scoring as matchDiagnosticEngine() in the frontend
async function workbench({ domain, targetId, zone, symptoms }) {
  let best;
  let bestScore = -1;
  for (const d of (await load('diseases')).filter((x) => x.domain === domain)) {
    let score = (d.targetIds.includes(targetId) ? 45 : 0) + (d.zones.includes(zone) ? 20 : 0);
    score += count(symptoms, d.symptomIds) * 22;
    if (domain === 'plant' && targetId === 'potato' && d.id === 'late-blight') score += 5;
    if (domain === 'animal' && targetId === 'cattle' && d.id === 'fmd') score += 5;
    if (score > bestScore) [best, bestScore] = [d, score];
  }
  if (!best) return [];
  const isDefault =
    (domain === 'plant' && targetId === 'potato' && best.id === 'late-blight' && symptoms.includes('water-soaked-lesions')) ||
    (domain === 'animal' && targetId === 'cattle' && best.id === 'fmd' && symptoms.includes('ropy-salivation'));
  let confidence = best.baseConfidence;
  if (!isDefault) {
    const base = 74 + (best.targetIds.includes(targetId) ? 10 : 0) + (best.zones.includes(zone) ? 5 : 0);
    confidence = Math.min(98.9, Number((base + count(symptoms, best.symptomIds) * 4.3).toFixed(1)));
  }
  return [{ disease: best, confidence }];
}

const rank = (items, field, symptoms) =>
  items
    .map((item) => ({ item, hits: count(item[field], symptoms) }))
    .filter((r) => r.hits > 0)
    .sort((a, b) => b.hits - a.hits);

export async function diagnose(input) {
  if (input.engine === 'workbench') return workbench(input);
  if (input.engine === 'livestock') {
    return rank(await load('triage-outcomes'), 'matchingSymptomIds', input.symptoms).map((r) => ({ outcome: r.item, hits: r.hits }));
  }
  const rules = (await load('symptom-rules')).filter((r) => r.domain === input.domain);
  return rank(rules, 'symptoms', input.symptoms).map((r) => ({ rule: r.item, hits: r.hits }));
}
