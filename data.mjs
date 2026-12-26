// SYNTHETIC SAMPLE DATA ONLY.
// These aggregates were invented to exercise the interface and scoring.
// They are not GRID data and must never be presented as real scouting evidence.
export const SAMPLE_NOTICE = 'Synthetic sample data — not GRID data, not real match evidence.';

export const tendencies = [
  // North Pier · Ascent · Defense · Operator
  item('North Pier (sample)', 'Ascent', 'Defense', 'Operator', 'A Main mouth', 18, 24, 31, '0–20s', 0.82, 0.52, 0.91, 0.86, '2026-12-18', 18, 74, 'Flash the mouth before the first peek; delay the dry swing by two seconds and pre-aim the deep corner.'),
  item('North Pier (sample)', 'Ascent', 'Defense', 'Operator', 'Mid doors', 11, 24, 14, '20–40s', 0.48, 0.44, 0.72, 0.68, '2026-12-18', 50, 46, 'Smoke doors early, then cross only after utility forces a reposition.'),
  item('North Pier (sample)', 'Ascent', 'Defense', 'Operator', 'B Main arch', 7, 24, 9, '0–20s', 0.31, 0.25, 0.58, 0.61, '2026-12-11', 82, 58, 'Send one info flash before committing numbers through B Main.'),
  item('North Pier (sample)', 'Ascent', 'Defense', 'Operator', 'Tree shoulder', 4, 24, 5, '40s+', 0.18, 0.12, 0.44, 0.52, '2026-12-04', 34, 30, 'Clear Tree with utility before planting; do not assume it is empty late.'),
  // North Pier · Ascent · Defense · Utility (cast origin)
  item('North Pier (sample)', 'Ascent', 'Defense', 'Utility', 'A Lobby cast origin', 15, 24, 22, '0–20s', 0.68, 0.5, 0.88, 0.8, '2026-12-18', 24, 82, 'Bait the early cast, wait out the effect, then take the space before the second charge.'),
  item('North Pier (sample)', 'Ascent', 'Defense', 'Utility', 'Mid link cast origin', 10, 24, 13, '20–40s', 0.45, 0.4, 0.7, 0.66, '2026-12-18', 55, 55, 'Hold one flash for the link timing instead of spending both at round start.'),
  item('North Pier (sample)', 'Ascent', 'Defense', 'Utility', 'B Lobby cast origin', 6, 24, 7, '0–20s', 0.28, 0.2, 0.52, 0.58, '2026-12-11', 78, 72, 'Fake early B pressure only if the team can punish the rotation.'),
  // North Pier · Ascent · Attack
  item('North Pier (sample)', 'Ascent', 'Attack', 'Operator', 'Mid tiles', 13, 26, 17, '20–40s', 0.56, 0.38, 0.84, 0.74, '2026-12-18', 48, 62, 'Contest tiles with utility before the Operator settles; avoid repeat dry peeks.'),
  item('North Pier (sample)', 'Ascent', 'Attack', 'Operator', 'A Main entry', 8, 26, 10, '0–20s', 0.34, 0.28, 0.62, 0.64, '2026-12-11', 20, 68, 'Layer the entry flash so the first angle cannot hold for free.'),
  item('North Pier (sample)', 'Ascent', 'Attack', 'Utility', 'A Lobby cast origin', 17, 26, 25, '0–20s', 0.72, 0.55, 0.9, 0.84, '2026-12-18', 24, 82, 'Expect the opening cast; play anti-flash positions for the first five seconds.'),
  item('North Pier (sample)', 'Ascent', 'Attack', 'Utility', 'B Lobby cast origin', 9, 26, 11, '20–40s', 0.38, 0.35, 0.66, 0.6, '2026-12-18', 78, 72, 'Keep one defender B until the cast timing passes.'),
  // North Pier · Bind
  item('North Pier (sample)', 'Bind', 'Defense', 'Operator', 'B Long mouth', 14, 21, 19, '0–20s', 0.71, 0.46, 0.87, 0.79, '2026-12-15', 84, 34, 'Flash Long before showing; trade from the second angle, not the first.'),
  item('North Pier (sample)', 'Bind', 'Defense', 'Operator', 'A Short shoulder', 8, 21, 10, '20–40s', 0.42, 0.36, 0.69, 0.65, '2026-12-15', 28, 38, 'Use utility to force the shoulder before crossing Short.'),
  item('North Pier (sample)', 'Bind', 'Defense', 'Utility', 'Hookah cast origin', 12, 21, 16, '0–20s', 0.62, 0.48, 0.85, 0.77, '2026-12-15', 66, 52, 'Bait the Hookah cast, then re-clear with numbers.'),
  item('North Pier (sample)', 'Bind', 'Attack', 'Operator', 'A Lobby angle', 10, 23, 12, '20–40s', 0.47, 0.4, 0.74, 0.7, '2026-12-15', 18, 58, 'Do not repeek the lobby angle without a flash or smoke.'),
  item('North Pier (sample)', 'Bind', 'Attack', 'Utility', 'B Lobby cast origin', 15, 23, 21, '0–20s', 0.7, 0.52, 0.89, 0.82, '2026-12-15', 80, 66, 'Play for the retake if the opening cast lands; protect Hookah timing.'),
  // Cloudline · Ascent
  item('Cloudline (sample)', 'Ascent', 'Defense', 'Operator', 'Mid doors', 16, 28, 21, '0–20s', 0.63, 0.49, 0.93, 0.88, '2026-12-20', 50, 46, 'Smoke doors on the first timing and punish the rotate through market.'),
  item('Cloudline (sample)', 'Ascent', 'Defense', 'Operator', 'A Main mouth', 9, 28, 11, '20–40s', 0.36, 0.3, 0.68, 0.63, '2026-12-20', 18, 74, 'Clear deep A Main only after mid pressure pulls support away.'),
  item('Cloudline (sample)', 'Ascent', 'Defense', 'Utility', 'Tree cast origin', 13, 28, 18, '20–40s', 0.51, 0.44, 0.86, 0.76, '2026-12-20', 34, 30, 'Save one piece of utility for Tree before the plant.'),
  item('Cloudline (sample)', 'Ascent', 'Attack', 'Operator', 'B Main arch', 12, 25, 15, '20–40s', 0.52, 0.39, 0.85, 0.73, '2026-12-20', 82, 58, 'Hold the arch crossfire until the Operator reveals or rotates.'),
  item('Cloudline (sample)', 'Ascent', 'Attack', 'Utility', 'Mid link cast origin', 14, 25, 19, '0–20s', 0.61, 0.47, 0.9, 0.81, '2026-12-20', 55, 55, 'Expect early mid utility; split only after it is spent.'),
  // Cloudline · Lotus (thin samples included on purpose)
  item('Cloudline (sample)', 'Lotus', 'Defense', 'Operator', 'C Bend shoulder', 5, 9, 6, '0–20s', 0.6, 0.4, 0.8, 0.45, '2026-12-09', 78, 30, 'Thin sample: note it, but do not build the whole plan around it.'),
  item('Cloudline (sample)', 'Lotus', 'Defense', 'Utility', 'A Lobby cast origin', 4, 9, 5, '0–20s', 0.5, 0.33, 0.76, 0.42, '2026-12-09', 20, 72, 'Thin sample: bait once and verify before committing utility.'),
  item('Cloudline (sample)', 'Lotus', 'Attack', 'Operator', 'B Upper angle', 3, 8, 4, '20–40s', 0.42, 0.25, 0.7, 0.4, '2026-12-09', 50, 48, 'Thin sample: respect the angle, gather more rounds.'),
  item('Cloudline (sample)', 'Lotus', 'Attack', 'Utility', 'C Lobby cast origin', 6, 8, 8, '0–20s', 0.75, 0.5, 0.78, 0.48, '2026-12-09', 80, 68, 'Thin sample despite the rate: the denominator is only eight rounds.'),
];

function item(team, map, side, layer, zone, roundsWithEvent, roundsObserved, eventCount, timeBucket, recentRate, earlierRate, recency, stability, lastSeen, x, y, antiStrat) {
  return { team, map, side, layer, zone, roundsWithEvent, roundsObserved, eventCount, timeBucket, recentRate, earlierRate, recency, stability, lastSeen, x, y, antiStrat };
}
