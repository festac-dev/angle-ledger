# Branch-only Bytex CI evidence — do not merge

This branch (`bytex-er-ci-evidence`) exists only to get a real GitHub Actions `dotnet test` run for a proposed Bytex change. The GitHub App integration cannot fork BYTEX-TRADE/bytex or create a new repository (both 403, 2026-12-27), so the overlay is hosted on a branch of an App-selected public repo. `main` is untouched. Delete this branch after recording the CI result. This is CI evidence, not a submission, and Angle Ledger itself is unchanged on main.

# Bytex efficiency-ratio overlay CI

CI evidence repo for a proposed Bytex change (Kaufman efficiency
ratio indicator + efficiency-gated community strategy), base commit
`0cc833dadc17d5e616a2109f1c7f184541184ab8` of BYTEX-TRADE/bytex.

`overlay/` holds exactly the files the PR changes. The workflow
checks out upstream at the base commit, copies the overlay over it,
builds Release, runs the full `dotnet test` suite, and re-runs the
community backtest asserting the reported figures (34 closed,
PnL -40.08 USDT on the synthetic seed-7 catalog - a losing result,
disclosed, not tuned away).

Why not a fork: the authoring integration cannot fork upstream
(403), and its sandbox cannot connect VSTest to testhost. This gives
a real VSTest pass on the exact PR tree before the PR is opened.
