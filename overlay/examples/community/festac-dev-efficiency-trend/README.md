# Efficiency-gated trend (festac-dev)

Long-only BTCUSDT, 1-minute bars in the SIM catalog configuration used by the
shipped document example. Entry needs all three: EMA(12) above EMA(48),
Kaufman efficiency ratio over 20 bars at or above 0.45, and RSI(14) between
50 and 70. Exit when EMA order flips or efficiency falls to 0.25 or below.
Fixed size 0.01 BTC in the draft config; no leverage, no shorting, no
averaging down. One position at a time because entry requires flat.

Why: EMA crosses fire constantly in sideways markets. Efficiency ratio
separates travel from chop, so the cross only counts when price actually
went somewhere. RSI cap avoids buying the most stretched bar.

## Backtest result (real Engine run, 2026-12-26)

Data: shipped synthetic generator (default seed 7 in `TestData.RandomWalkBars`; the reproduce command below passes no seed and relies on that default), 5,000 one-minute SIM BTCUSDT
bars from 2025-01-01, start price 50,000. This is synthetic data, not a
market claim. Starting balances 1,000,000 USDT + 10 BTC, fees 0.1%.

From `result.json`: 68 orders, 68 fills, 34 closed positions, 7 winners /
27 losers (20.6% win rate). Final USDT 999,959.92, PnL -40.08 USDT,
fees 36.46 USDT, max drawdown 41.71 USDT. It loses on this synthetic
sample, mostly to fees. Re-run reproduced identical orders, positions,
currency and trade figures.

Reproduce from repo root:

```sh
dotnet run --project examples/Bytex.Examples -- write-sample-catalog ./catalog 5000
dotnet build examples/Bytex.Examples
dotnet run --project src/Bytex.Cli -- --plugins examples/Bytex.Examples/bin/Debug/net10.0 backtest --config examples/community/festac-dev-efficiency-trend/backtest.json --output ./reports
```

Note: the compiled source of truth is
`examples/Bytex.Examples/Strategies/EfficiencyTrend.cs` (plugin loading);
this community directory carries a byte-identical copy for review, plus
`backtest.json` and `result.json`. Keep the two copies in sync - the
backtest runs the compiled one. Config is validated in the constructor
(fast < slow, positive periods/size, 0 <= exit < entry <= 1); RSI period
is config (`rsiPeriod`, default 14, as run).
