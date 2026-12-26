# Angle Ledger — Cloud9 x JetBrains submission checklist

Category 1 (VAL / Game Changers). Deadline **2027-01-12 20:00 WAT**.
Internal target: submit by **2027-01-04**, before the BNB window opens.
Status key: ✅ done · ⬜ todo · ⛔ blocked on a decision/input.

## Product

- ✅ MVP board: filters, Operator + utility cast-origin layers, schematic
  heatmap with hard counts, tendency receipts, Wilson intervals, evidence
  states, anti-strat cards, copy summary, print report
- ✅ Synthetic sample data labelled in header, hero, copied summary, README
- ✅ Deploy-ready static bundle: `vercel.json` (security headers, cache),
  `404.html`, `favicon.svg`, OG/Twitter meta, skip link, noscript note,
  `aria-pressed` layer toggle, reduced-motion support
- ✅ Tests green (`npm test`), zero runtime dependencies
- ⬜ GRID ingestion spike **outside** this repo; verify map bounds, round
  attribution, side, cast origin, Operator possession evidence
- ⬜ Generate aggregate-only data module under GRID licence terms
- ⬜ Swap aggregates in, remove sample labels **only** when numbers are real
- ⬜ Re-run tests + full manual pass on the real-data build

## Data-licence guardrails

- ⬜ No raw GRID files, extracts, caches, or derived databases in repo/deploy
  (`.gitignore` already blocks `*.zst/*.jsonl/*.parquet/*.db`, `grid-data/`,
  `data/raw/`, `data/derived/`)
- ⬜ `git status` + deploy file list eyeballed before every publish
- ⬜ Utility points described as cast origins everywhere (UI, README, demo)
- ⬜ Predictability score never described as win probability

## JetBrains evidence

- ⬜ Use a JetBrains tool genuinely on this codebase (e.g. WebStorm) and
  keep sanitized evidence (project files/screenshots) if appropriate
- ⬜ Describe that use truthfully in the submission; claim nothing unused
- ⛔ $1,000 JetBrains Air / AI-workflow bonus requires publicly describing
  AI/Junie/Air use — conflicts with the no-public-AI-disclosure rule.
  Default: **skip the bonus** unless Festus explicitly overrides

## Demo video (≤ 3:00, public YouTube)

- ✅ Script + storyboard + recording checklist in `DEMO.md` (2:45 target)
- ⬜ Synthetic narration generated (approved), captions burned in
- ⬜ Record functioning product only; no slide-only segments
- ⬜ If still on synthetic data, keep the honesty line and sample pill
- ⬜ Upload unlisted, watch fully, then public; verify duration ≤ 3:00

## Repo and deploy

- ⬜ Public repo with README run instructions + ISC licence (both present)
- ⬜ Deploy static bundle; verify live URL, 404 page, headers, mobile layout
- ⬜ Screenshots for the submission gallery from the **live** build
  (`screenshots/` holds local renders of the synthetic-data build)
- ⬜ Final link check: live app, repo, video all open logged-out

## Submission form

- ⬜ Category 1 selected; solo entry; rules/age already confirmed
- ⬜ Description matches shipped reality (data status stated plainly)
- ⬜ Submit by 2027-01-04 target; hard deadline 2027-01-12 20:00 WAT
- ⬜ Screenshot the confirmation page; save submission URL in goal notes
