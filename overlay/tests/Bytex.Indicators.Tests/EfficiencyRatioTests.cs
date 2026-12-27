namespace Bytex.Indicators.Tests;

// ER = |price - price N inputs ago| / sum of |step| over the window, so N + 1 inputs are needed.
public class EfficiencyRatioTests
{
    [Fact]
    public void Straight_line_gives_one()
    {
        EfficiencyRatio er = new(3);
        foreach (decimal v in new[] { 10m, 11m, 12m, 13m })
        {
            er.UpdateRaw(v);
        }
        Assert.True(er.IsInitialized);
        Assert.Equal(1m, er.Value);
    }

    [Fact]
    public void Round_trip_gives_zero()
    {
        EfficiencyRatio er = new(3);
        foreach (decimal v in new[] { 10m, 12m, 11m, 10m })
        {
            er.UpdateRaw(v);
        }
        Assert.Equal(0m, er.Value);
    }

    [Fact]
    public void Flat_series_gives_zero()
    {
        EfficiencyRatio er = new(3);
        foreach (decimal v in new[] { 10m, 10m, 10m, 10m })
        {
            er.UpdateRaw(v);
        }
        Assert.True(er.IsInitialized);
        Assert.Equal(0m, er.Value);
    }

    [Fact]
    public void Noisy_up_matches_hand_computation()
    {
        // |13-10| / (2+1+2) = 3/5 = 0.6
        EfficiencyRatio er = new(3);
        foreach (decimal v in new[] { 10m, 12m, 11m, 13m })
        {
            er.UpdateRaw(v);
        }
        Assert.Equal(0.6m, er.Value);
    }

    [Fact]
    public void Before_period_plus_one_inputs_not_initialized()
    {
        EfficiencyRatio er = new(3);
        foreach (decimal v in new[] { 10m, 11m, 12m })
        {
            er.UpdateRaw(v);
            Assert.True(er.HasInputs);
            Assert.False(er.IsInitialized);
            Assert.Equal(0m, er.Value);
        }
        er.UpdateRaw(13m);
        Assert.True(er.IsInitialized);
    }

    [Fact]
    public void Reset_forgets_the_window()
    {
        EfficiencyRatio er = new(2);
        foreach (decimal v in new[] { 10m, 11m, 12m })
        {
            er.UpdateRaw(v);
        }
        er.Reset();
        Assert.False(er.HasInputs);
        Assert.False(er.IsInitialized);
        Assert.Equal(0m, er.Value);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-1)]
    public void Non_positive_period_is_rejected(int period)
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new EfficiencyRatio(period));
    }

    [Fact]
    public void Straight_downtrend_gives_one()
    {
        EfficiencyRatio er = new(3);
        foreach (decimal v in new[] { 13m, 12m, 11m, 10m })
        {
            er.UpdateRaw(v);
        }

        Assert.Equal(1m, er.Value);
    }

    [Fact]
    public void Period_one_is_one_whenever_price_moves_and_zero_when_flat()
    {
        EfficiencyRatio er = new(1);
        er.UpdateRaw(10m);
        Assert.False(er.IsInitialized);
        er.UpdateRaw(9m);
        Assert.True(er.IsInitialized);
        Assert.Equal(1m, er.Value);
        er.UpdateRaw(9m);
        Assert.Equal(0m, er.Value);
    }

    [Fact]
    public void Oldest_input_leaves_the_window()
    {
        // Window 10,12,11,13 gives 0.6; the next input evicts 10, leaving
        // 12,11,13,13: |13-12| / (1+2+0) = 1/3.
        EfficiencyRatio er = new(3);
        foreach (decimal v in new[] { 10m, 12m, 11m, 13m })
        {
            er.UpdateRaw(v);
        }

        Assert.Equal(0.6m, er.Value);
        er.UpdateRaw(13m);
        Assert.Equal(1m / 3m, er.Value);
    }

    [Fact]
    public void Value_keeps_updating_after_initialization()
    {
        EfficiencyRatio er = new(2);
        foreach (decimal v in new[] { 10m, 11m, 12m })
        {
            er.UpdateRaw(v);
        }

        Assert.Equal(1m, er.Value);
        er.UpdateRaw(10m); // window 11,12,10: |10-11| / (1+2) = 1/3
        Assert.Equal(1m / 3m, er.Value);
    }

    [Fact]
    public void Reset_then_refill_reinitializes_from_scratch()
    {
        EfficiencyRatio er = new(2);
        foreach (decimal v in new[] { 10m, 11m, 12m })
        {
            er.UpdateRaw(v);
        }

        er.Reset();
        er.UpdateRaw(20m);
        er.UpdateRaw(18m);
        Assert.False(er.IsInitialized);
        er.UpdateRaw(19m); // |19-20| / (2+1) = 1/3
        Assert.True(er.IsInitialized);
        Assert.Equal(1m / 3m, er.Value);
    }

    [Fact]
    public void Default_period_and_price_type_follow_the_peer_pattern()
    {
        EfficiencyRatio er = new();
        Assert.Equal(EfficiencyRatio.DefaultPeriod, er.Period);
        Assert.Equal("ER(10)", er.Name);
        Assert.Equal(Bytex.Core.Model.PriceType.Last, er.PriceType);
        Assert.Equal(Bytex.Core.Model.PriceType.Bid, new EfficiencyRatio(5, Bytex.Core.Model.PriceType.Bid).PriceType);
    }

    [Fact]
    public void Period_that_would_overflow_the_window_is_rejected()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new EfficiencyRatio(int.MaxValue));
    }

    [Fact]
    public void Matches_naive_recomputation_on_a_seeded_walk()
    {
        // Deterministic LCG walk (no Random: same series every run).
        // Expected value recomputed naively from the raw inputs, not
        // from the indicator, so a window/eviction bug cannot agree
        // with itself.
        const int period = 7;
        EfficiencyRatio er = new(period);
        List<decimal> inputs = [];
        ulong state = 20261227;
        decimal price = 100m;
        for (int i = 0; i < 500; i++)
        {
            state = unchecked((state * 6364136223846793005UL) + 1442695040888963407UL) >> 11;
            price += ((long)(state % 2001) - 1000) / 100m;
            inputs.Add(price);
            er.UpdateRaw(price);
            if (inputs.Count <= period)
            {
                Assert.False(er.IsInitialized);
                continue;
            }

            List<decimal> window = inputs[^ (period + 1)..];
            decimal path = 0m;
            for (int k = 1; k < window.Count; k++)
            {
                path += Math.Abs(window[k] - window[k - 1]);
            }

            decimal expected = path == 0m
                ? 0m
                : Math.Abs(window[^1] - window[0]) / path;
            Assert.Equal(expected, er.Value);
            Assert.InRange(er.Value, 0m, 1m);
        }
    }

    [Fact]
    public void Scale_and_shift_do_not_change_the_ratio()
    {
        decimal[] series = [10m, 12m, 11m, 13m, 12m];
        EfficiencyRatio plain = new(4);
        EfficiencyRatio scaled = new(4);
        foreach (decimal v in series)
        {
            plain.UpdateRaw(v);
            scaled.UpdateRaw((v * 1000m) + 555m);
        }

        Assert.Equal(plain.Value, scaled.Value);
    }
}
