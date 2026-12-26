# Angle Ledger

**Scout the habit. See the evidence.**

Angle Ledger is an evidence-first VALORANT / Game Changers scouting board built for the Cloud9 x JetBrains Category 1 brief: tactical scouting, utility placement, and Operator profiling.

A coach picks an opponent, map, side, and evidence layer. The board ranks repeatable early-round setups on an original schematic map. Every tendency carries a receipt: rounds with the event, rounds observed, rate, 95% Wilson interval, event count, time bucket, trend, last-seen date, evidence state, predictability score, and one anti-strat coaching prompt.

## Honest data status

This local MVP uses **synthetic sample data only**.

- The teams are fictional sample teams.
- The aggregates in `data.mjs` were invented to exercise the interface and scoring.
- Nothing in this build is GRID data.
- Nothing here is real match evidence or a real scouting claim.
- The interface labels the sample data in the header, hero, copied summary, and this README.

Before a real hackathon submission, replace the sample aggregates with aggregate results derived under the official GRID data terms. Keep raw GRID files, decompressed extracts, caches, and derived databases outside the public repository and deployment. Ship aggregate results only.

## What works

- Opponent, map, and side filters.
- Operator setup and utility cast-origin layers.
- Original schematic heatmap with hard counts on every point.
- Clickable heat points and ranked tendency cards.
- Tendency receipt with sample size, denominator, Wilson interval, trend, recency fields, and evidence state.
- Transparent predictability score combining concentration, sample adequacy, recency, and stability.
- Thin-sample downgrade below 12 observed rounds.
- Anti-strat card for the selected tendency.
- Copyable coach summary that retains the synthetic-data notice.
- Print stylesheet for a one-page report.
- Responsive layout and keyboard-focus states.
- No accounts, database, chatbot, betting language, live prediction, or copied game artwork.

## Important limitations

- Utility points are **cast origins**, not landing locations.
- The predictability score is a ranking aid, not a win probability.
- Anti-strat cards are coaching prompts, not guaranteed counters.
- A tendency does not prove causation.
- Sample coordinates are illustrative and are not normalized from real match data.
- JetBrains tooling evidence still needs to be created genuinely before submission; this local MVP does not claim WebStorm, PyCharm, DataGrip, Junie, or Air use.

## Run locally

Requirements: Node.js 20 or newer. There are no package dependencies.

```bash
cd angle-ledger
npm start
```

Open <http://localhost:4173>.

You can also serve the folder with any static file server. Opening `index.html` directly may fail in some browsers because the app uses ES modules.

## Test

```bash
npm test
```

The tests cover Wilson intervals, evidence states, predictability scoring, trend thresholds, filtering/ranking, and synthetic-data validity/labelling.

## Files

- `index.html` — page structure and methodology copy.
- `styles.css` — original ledger-board visual system and print layout.
- `app.js` — filters, schematic heatmap, receipt, ranking, copy, and print interactions.
- `data.mjs` — clearly labelled synthetic aggregate sample data.
- `scoring.mjs` — Wilson interval, evidence state, trend, predictability, enrichment, and filtering.
- `server.mjs` — dependency-free local static server.
- `test/scoring.test.mjs` — Node test suite.
- `DEMO.md` — 2:45 demo script, storyboard, and recording checklist.
- `SUBMISSION.md` — Cloud9 submission checklist with status and guardrails.
- `vercel.json` / `404.html` / `favicon.svg` — deploy-ready static bundle bits.
- `screenshots/` — local renders of the synthetic-data build (regenerate from
  the live build before submitting).

## Deploy

Static bundle, no build step. Any static host works; `vercel.json` ships
security headers and short cache rules for the app files. Verify the live
URL, 404 page, and mobile layout after deploying, and confirm no raw or
derived GRID data is in the deploy file list.

## Next steps toward a compliant submission

1. Complete the GRID ingestion spike outside this repository.
2. Verify map bounds, round attribution, side, ability cast origin, and whether Operator possession can be evidenced reliably.
3. Generate a small aggregate JSON/module from real data under the hackathon licence.
4. Replace the synthetic sample aggregates and remove sample labels only when the displayed numbers are real and reproducible.
5. Use a JetBrains tool genuinely, commit sanitized project evidence if appropriate, and describe that use truthfully.
6. Record a functioning-product demo under three minutes with clear synthetic narration and captions.
7. Publish the repository with run instructions and an open-source licence, then verify no raw or derived GRID data files are included.

## Licence

ISC. See `LICENSE`.
