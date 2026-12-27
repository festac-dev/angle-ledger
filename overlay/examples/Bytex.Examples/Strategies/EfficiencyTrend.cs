using Bytex.Core.Model;
using Bytex.Core.Model.Data;
using Bytex.Core.Model.Identifiers;
using Bytex.Core.Model.Instruments;
using Bytex.Core.Trading;
using Bytex.Indicators;

namespace Bytex.Examples.Strategies;

public sealed record EfficiencyTrendConfig : StrategyConfig
{
    public required MarketKey MarketKey { get; init; }
    public required CandleSeries CandleSeries { get; init; }
    public int FastPeriod { get; init; } = 12;
    public int SlowPeriod { get; init; } = 48;
    public int EfficiencyPeriod { get; init; } = 20;
    public int RsiPeriod { get; init; } = 14;
    public decimal EntryEfficiency { get; init; } = 0.45m;
    public decimal ExitEfficiency { get; init; } = 0.25m;
    public decimal TradeSize { get; init; } = 0.01m;
}

/// <summary>
/// Long only. Enters when price is travelling efficiently (not chopping),
/// the fast EMA is above the slow EMA, and RSI is strong but not stretched.
/// Exits when efficiency decays or the EMA order flips. The efficiency gate
/// is the point: an EMA cross in a sideways market is mostly noise.
/// </summary>
public sealed class EfficiencyTrend : Strategy<EfficiencyTrendConfig>
{
    private readonly ExponentialMovingAverage _fast;
    private readonly ExponentialMovingAverage _slow;
    private readonly EfficiencyRatio _efficiency;
    private readonly RelativeStrengthIndex _rsi;
    private Instrument? _instrument;

    public EfficiencyTrend(EfficiencyTrendConfig config) : base(config)
    {
        // Refuse a configuration that cannot mean what it says, rather than
        // trading on it: a fast average at or above the slow one is not a
        // trend filter, and an entry gate at or below the exit gate would
        // enter and exit on the same bar.
        ArgumentOutOfRangeException.ThrowIfLessThan(config.FastPeriod, 1);
        ArgumentOutOfRangeException.ThrowIfLessThanOrEqual(config.SlowPeriod, config.FastPeriod);
        ArgumentOutOfRangeException.ThrowIfLessThan(config.EfficiencyPeriod, 1);
        ArgumentOutOfRangeException.ThrowIfLessThan(config.RsiPeriod, 1);
        ArgumentOutOfRangeException.ThrowIfLessThanOrEqual(config.TradeSize, 0m);
        if (config.ExitEfficiency < 0m || config.EntryEfficiency > 1m
            || config.EntryEfficiency <= config.ExitEfficiency)
        {
            throw new ArgumentOutOfRangeException(
                nameof(config.EntryEfficiency),
                "Efficiency thresholds must satisfy 0 <= exit < entry <= 1.");
        }

        _fast = new ExponentialMovingAverage(config.FastPeriod);
        _slow = new ExponentialMovingAverage(config.SlowPeriod);
        _efficiency = new EfficiencyRatio(config.EfficiencyPeriod);
        _rsi = new RelativeStrengthIndex(config.RsiPeriod);
    }

    protected override void OnStart()
    {
        _instrument = Cache.Instrument(Config.MarketKey);
        if (_instrument is null)
        {
            return;
        }

        RegisterIndicatorForBars(Config.CandleSeries, _fast);
        RegisterIndicatorForBars(Config.CandleSeries, _slow);
        RegisterIndicatorForBars(Config.CandleSeries, _efficiency);
        RegisterIndicatorForBars(Config.CandleSeries, _rsi);
        SubscribeBars(Config.CandleSeries);
    }

    protected override void OnBar(Bar bar)
    {
        if (_instrument is null || !_fast.IsInitialized || !_slow.IsInitialized
            || !_efficiency.IsInitialized || !_rsi.IsInitialized)
        {
            return;
        }

        bool trending = _fast.Value > _slow.Value
            && _efficiency.Value >= Config.EntryEfficiency
            && _rsi.Value is >= 50m and <= 70m;
        bool decayed = _fast.Value < _slow.Value
            || _efficiency.Value <= Config.ExitEfficiency;

        if (trending && Portfolio.IsFlat(Config.MarketKey))
        {
            SubmitOrder(OrderFactory.Market(Config.MarketKey, OrderSide.Buy,
                _instrument.MakeQuantity(Config.TradeSize)));
        }
        else if (decayed && Portfolio.IsNetLong(Config.MarketKey))
        {
            CloseAllPositions(Config.MarketKey);
        }
    }

    protected override void OnStop()
    {
        if (_instrument is null)
        {
            return;
        }

        CancelAllOrders(Config.MarketKey);
        CloseAllPositions(Config.MarketKey);
    }
}
