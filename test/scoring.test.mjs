import test from 'node:test';
import assert from 'node:assert/strict';
import { wilsonInterval, evidenceState, predictabilityScore, trendLabel, filterTendencies } from '../scoring.mjs';
import { tendencies, SAMPLE_NOTICE } from '../data.mjs';

test('Wilson interval contains the observed rate and stays in bounds', () => {
  const result = wilsonInterval(18, 24);
  assert.equal(result.rate, 0.75);
  assert.ok(result.low > 0.5 && result.low < 0.75);
  assert.ok(result.high > 0.75 && result.high < 1);
});

test('Wilson interval rejects impossible counts', () => {
  assert.throws(() => wilsonInterval(25, 24), RangeError);
  assert.throws(() => wilsonInterval(0, 0), RangeError);
});

test('evidence states downgrade thin samples', () => {
  assert.equal(evidenceState(8, 6), 'thin sample');
  assert.equal(evidenceState(24, 18), 'strong');
  assert.equal(evidenceState(24, 7), 'watch');
});

test('predictability rewards sample size at the same rate', () => {
  const base = { recentRate: 0.7, earlierRate: 0.6, recency: 0.9, stability: 0.8 };
  const thin = predictabilityScore({ ...base, roundsWithEvent: 6, roundsObserved: 8 });
  const deep = predictabilityScore({ ...base, roundsWithEvent: 24, roundsObserved: 32 });
  assert.ok(deep > thin);
  assert.ok(deep <= 100 && thin >= 0);
});

test('trend labels use a twelve-point threshold', () => {
  assert.equal(trendLabel({ recentRate: 0.7, earlierRate: 0.5 }), 'strengthening');
  assert.equal(trendLabel({ recentRate: 0.4, earlierRate: 0.6 }), 'fading');
  assert.equal(trendLabel({ recentRate: 0.55, earlierRate: 0.5 }), 'stable');
});

test('filters return ranked enriched tendencies', () => {
  const result = filterTendencies(tendencies, {
    team: 'North Pier (sample)', map: 'Ascent', side: 'Defense', layer: 'Operator',
  });
  assert.equal(result.length, 4);
  assert.equal(result[0].zone, 'A Main mouth');
  assert.ok(result[0].score >= result[1].score);
  assert.equal(result[0].state, 'strong');
});

test('sample data is explicitly synthetic and internally valid', () => {
  assert.match(SAMPLE_NOTICE, /Synthetic sample data/);
  assert.match(SAMPLE_NOTICE, /not GRID data/);
  for (const item of tendencies) {
    assert.ok(item.roundsWithEvent <= item.roundsObserved, item.zone);
    assert.ok(item.eventCount >= item.roundsWithEvent, item.zone);
    assert.ok(item.x >= 0 && item.x <= 100 && item.y >= 0 && item.y <= 100, item.zone);
    assert.ok(item.antiStrat.length > 20, item.zone);
  }
});
