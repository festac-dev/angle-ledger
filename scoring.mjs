export function wilsonInterval(successes, total, z = 1.96) {
  if (!Number.isInteger(successes) || !Number.isInteger(total) || total <= 0 || successes < 0 || successes > total) {
    throw new RangeError('successes must be an integer between 0 and total, and total must be positive');
  }
  const p = successes / total;
  const z2 = z * z;
  const denominator = 1 + z2 / total;
  const centre = (p + z2 / (2 * total)) / denominator;
  const margin = (z * Math.sqrt((p * (1 - p) + z2 / (4 * total)) / total)) / denominator;
  return {
    rate: p,
    low: Math.max(0, centre - margin),
    high: Math.min(1, centre + margin),
  };
}

export function evidenceState(roundsObserved, roundsWithEvent) {
  if (roundsObserved < 12) return 'thin sample';
  if (roundsObserved >= 20 && roundsWithEvent >= 8) return 'strong';
  return 'watch';
}

export function predictabilityScore(item) {
  const { rate } = wilsonInterval(item.roundsWithEvent, item.roundsObserved);
  const sampleAdequacy = Math.min(1, item.roundsObserved / 32);
  const recency = clamp(item.recency ?? 0.5);
  const stability = clamp(item.stability ?? 0.5);
  const concentration = Math.sqrt(rate);
  return Math.round(100 * concentration * (0.45 + 0.55 * sampleAdequacy) * (0.65 + 0.35 * recency) * (0.7 + 0.3 * stability));
}

export function trendLabel(item) {
  const delta = (item.recentRate ?? 0) - (item.earlierRate ?? 0);
  if (delta >= 0.12) return 'strengthening';
  if (delta <= -0.12) return 'fading';
  return 'stable';
}

export function enrich(item) {
  const interval = wilsonInterval(item.roundsWithEvent, item.roundsObserved);
  return {
    ...item,
    ...interval,
    score: predictabilityScore(item),
    state: evidenceState(item.roundsObserved, item.roundsWithEvent),
    trend: trendLabel(item),
  };
}

export function filterTendencies(items, filters) {
  return items
    .filter((item) =>
      (!filters.team || item.team === filters.team) &&
      (!filters.map || item.map === filters.map) &&
      (!filters.side || item.side === filters.side) &&
      (!filters.layer || item.layer === filters.layer))
    .map(enrich)
    .sort((a, b) => b.score - a.score || b.roundsWithEvent - a.roundsWithEvent);
}

function clamp(value) {
  return Math.max(0, Math.min(1, Number(value) || 0));
}
