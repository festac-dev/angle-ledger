using Bytex.Core.Model;

namespace Bytex.Indicators;

/// <summary>
/// Kaufman efficiency ratio: net displacement divided by total path length over
/// the lookback, from 0 (pure chop, or no movement) to 1 (a straight line).
/// Needs period + 1 values: period intervals separate the endpoints, so
/// <see cref="Indicator.IsInitialized"/> waits for the (period + 1)th input.
/// The path sum is recomputed each update, O(period), rather than kept as a
/// rolling total: subtracting an expired step from a decimal sum can leave a
/// residual that reads as movement in a flat market.
/// </summary>
public sealed class EfficiencyRatio : Indicator
{
    /// <summary>The period Kaufman defined the ratio with.</summary>
    public const int DefaultPeriod = 10;

    private readonly RollingWindow _window;

    public EfficiencyRatio(int period = DefaultPeriod, PriceType priceType = PriceType.Last)
        : base($"ER({period})", priceType)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(period, 1);
        // The window holds period + 1 values; refuse the one period that overflows it.
        ArgumentOutOfRangeException.ThrowIfGreaterThan(period, int.MaxValue - 1);
        Period = period;
        _window = new RollingWindow(period + 1);
    }

    public int Period { get; }

    /// <summary>Value from 0 to 1 once initialized; 0 before that and on a flat window.</summary>
    public decimal Value { get; private set; }

    public override void UpdateRaw(decimal value)
    {
        HasInputs = true;
        _window.Add(value);
        if (!_window.IsFull)
        {
            return;
        }

        decimal path = 0m;
        for (int i = 1; i < _window.Count; i++)
        {
            path += Math.Abs(_window[i] - _window[i - 1]);
        }

        Value = path == 0m ? 0m : Math.Abs(_window.Latest - _window.Oldest) / path;
        IsInitialized = true;
    }

    public override void Reset()
    {
        base.Reset();
        _window.Clear();
        Value = 0m;
    }
}
