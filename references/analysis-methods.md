# Analysis methods

Start with the quantity the reader needs. A queue manager may need the backlog at closing time, the number of cases handled during a shift, or the typical wait for a new arrival. The same records answer all three questions with different calculations.

All examples use synthetic data. Start with [source and table checks](data-engineering.md) if the records are unverified. See [Decision testing](decision-testing.md) for uncertainty, inference and intervention design.

## Contents

- [Choose the comparison](#choose-the-comparison)
- [Describe the distribution](#describe-the-distribution)
- [Reconcile stocks and flows](#reconcile-stocks-and-flows)
- [Choose exposure and weights](#choose-exposure-and-weights)
- [Separate performance from mix](#separate-performance-from-mix)
- [Build an ordered funnel](#build-an-ordered-funnel)
- [Measure retention at equal ages](#measure-retention-at-equal-ages)
- [Investigate unusual readings](#investigate-unusual-readings)
- [Forecast against a credible baseline](#forecast-against-a-credible-baseline)
- [Test the result before release](#test-the-result-before-release)

## Choose the comparison

Write one sentence naming the eligible population, observation unit, outcome, comparison, time zone and cutoff. For example, “Compare the share of requests resolved within 24 hours among requests opened in the first four complete Mondays of each quarter, using UTC and allowing every request a full day of follow-up.”

| Reader asks | Calculate | Check before interpreting |
| --- | --- | --- |
| How much changed? | Current minus reference, in the original units | Same scope, units, prices and coverage |
| How fast did it grow? | `(current − reference) / reference` for a positive base | A tiny base can dominate rankings. For a zero or negative base show both values and the absolute change |
| How far from target? | Actual minus target, with favorable direction labeled | Use the target version in force on that date |
| Which groups account for the change? | Group total now minus group total then | Use disjoint groups, include entrants and exits, reconcile to the total |
| How do peers compare? | Rate per comparable opportunity or a standardized rate | Comparable exposure, case mix and outcome maturity |

Moving from 40/200 to 60/240 is a rise from 20% to 25%. That is **5 percentage points** or **25% relative growth** in the rate. The count rose by 20, or 50%. Label which change a headline reports.

Match partial periods on elapsed time and operating days. Check holidays, daylight saving, reporting delays and late corrections. A quiet day and an absent feed can look identical. Show the data cutoff and mark incomplete periods separately. Use the same vintage of historical data when reproducing a past decision.

## Describe the distribution

1. Count eligible units, measured units, missing values, zeros and distinct entities. Compare missingness by group and time. A measured subset can change even when the underlying population stays stable.
2. Use totals for workload, the arithmetic mean for cost per unit, the median and interquartile range for typical experience, and a high percentile or threshold breach rate for the tail. Report the unit and sample size beside each.
3. Inspect a histogram or empirical cumulative distribution with common axes across groups. Look for rounding, capped values, multiple peaks and gaps. Separate populations only when the distinction has a defensible meaning.
4. Record the quantile convention. For nearest rank, sort ascending and select position `ceil(p × n)` starting at 1 for `0 < p ≤ 1`. Recompute from observations or merge compatible distribution summaries. Averaging daily percentiles generally gives the wrong monthly percentile.

For waits of 2, 3, 3, 4 and 38 minutes, the median is 3, the mean is 10 and 1 of 5 exceeded 15 minutes. The nearest-rank 95th percentile is the single longest wait. Show the observations at this size. Check open cases separately because a completed-only sample can hide the longest waits.

## Reconcile stocks and flows

| Quantity | Over time | Across groups at one time |
| --- | --- | --- |
| Stock, such as open cases | Use the balance at a cutoff or a time-weighted average | Sum synchronized, disjoint balances |
| Flow, such as new cases | Sum events in non-overlapping intervals | Attribute each event once |
| Distinct active accounts | Recount distinct IDs across the whole interval | Deduplicate shared accounts before calculating the total |
| Ratio, such as resolution share | Rebuild from its components for the selected window | Pool eligible counts or use declared reference weights |

Use half-open windows `[start, end)`. For a ledger, define the opening balance immediately before start and closing balance immediately before end. A boundary event then belongs to exactly one window. Sort changes by effective time and a stable sequence. Keep the time a correction was received if historical reports must be reproducible.

**Balance check.** A queue opens with 40 cases, receives 18 new cases and 2 reopens, resolves 15 and cancels 1. Expected close is `40 + 18 + 2 − 15 − 1 = 44`. A reported 46 leaves two unexplained cases. Check transfers, duplicate reopens, missing events and cutoff alignment. Transfers between teams cancel at organization level.

**Average exposure.** A queue at 40 for 6 hours and 44 for 18 hours averages `(40 × 6 + 44 × 18) / 24 = 43` cases. Weight each known state by its duration. With daily closing snapshots alone, label the result as an average of closes. Flag missing or stale snapshots before carrying any balance forward. For a financial application, see the [inventory and cash flow example](worked-decisions.md).

## Choose exposure and weights

- For a binary outcome, count unique eligible units with the outcome divided by all eligible units. Verify that every success belongs to the denominator. The share must lie between 0 and 1.
- For repeated events, divide event count by time or opportunities at risk. Clip each unit's active interval to the reporting window, merge overlapping intervals for that unit and exclude ineligible downtime. Six failures over 300 machine-hours give 20 failures per 1,000 machine-hours. This rate is not a probability.
- For the typical opportunity, use `sum(successes) / sum(opportunities)`. For the typical site, give each eligible site one vote and label the result as a mean of site rates. Exclude undefined rates explicitly and report how many sites lack exposure.
- For survey estimates, use the supplied design weights and account for strata and clusters in uncertainty estimates. For a weighted mean use `sum(weight × value) / sum(weight)` over the same observed rows. Check weight concentration and missing outcomes.

An eligible group with 0 successes in 50 attempts has a measured 0% success rate. With 0 attempts, show “No opportunities.” With a failed import, show “Data unavailable.” Preserve these states through filters and export.

## Separate performance from mix

An overall rate can fall while every group improves. Use stable, exhaustive categories and show both counts and shares.

| Request type | Earlier successes / requests | Later successes / requests | Rate change |
| --- | ---: | ---: | ---: |
| Routine | 90 / 100 = 90% | 19 / 20 = 95% | +5 points |
| Complex | 12 / 20 = 60% | 65 / 100 = 65% | +5 points |
| All | 102 / 120 = 85% | 84 / 120 = 70% | −15 points |

Let `w` be each group's share of eligible requests and `r` its success rate. Subscripts 0 and 1 denote earlier and later. Sum across groups.

1. Hold the earlier mix fixed. At later rates the result is `(100 × 0.95 + 20 × 0.65) / 120 = 90%`.
2. The within-group contribution is `Σ w₀(r₁ − r₀) = 90% − 85% = +5 percentage points`.
3. The mix contribution is `Σ (w₁ − w₀)r₁ = 70% − 90% = −20 percentage points`.
4. Reconcile `+5 − 20 = −15` before rounding. Keep the observed 70% visible beside the standardized 90%.

The order allocates the interaction between mix and rate changes. State which weights you held fixed. For a symmetric split, use `Σ ((w₀ + w₁) / 2)(r₁ − r₀)` for the rate contribution and `Σ (w₁ − w₀)((r₀ + r₁) / 2)` for the mix contribution. If a group has no exposure in one period, its rate there is undefined. Report entrants and exits separately, or compare the common groups with renormalized weights and disclose the excluded volume. This decomposition describes arithmetic contributions. It cannot establish why the mix changed.

## Build an ordered funnel

Define the unit as a person, session or attempt. Specify the entry event, repeat policy, required steps, allowed skips, deadline and rule for tied timestamps. A person funnel with one first entry and an attempt funnel with retries answer different questions.

For a closed funnel with a 48-hour deadline from entry, keep one row per eligible entry. Use only entries whose deadlines fall within reliable observation. An implementation can follow this sequence.

```text
entry    = first eligible start for the chosen unit
deadline = entry.time + 48 hours
quote    = first quote after entry with time < deadline
confirm  = first confirmation after quote with time < deadline
```

Match every step to the same unit and journey. Order by timestamp and a trustworthy event sequence. Leave ambiguous ties unresolved if their order matters. Retain unmatched entries with empty later steps. Avoid multiplying rows by joining every quote to every confirmation.

Of 100 mature entries, 70 reach a quote and 42 confirm. Step conversions are 70/100 = 70% and 42/70 = 60%. Overall conversion is 42/100 = 42%. The losses are 30 and 28 entries. Inspect both the number lost and the conditional rate when choosing where to investigate.

For required steps, successive counts can only fall or stay flat. Test a retry, an event before entry, a missing intermediate event and a confirmation exactly at the deadline. Open funnels allowing entry at any step need separate entry populations.

## Measure retention at equal ages

Anchor each unit once at a defined event. Verify enough prior history to distinguish first-ever from first-observed activity. Define a qualifying return and whether age means elapsed time or local calendar days.

| Measure | Numerator among the original eligible cohort | Follow-up required |
| --- | --- | --- |
| Exact day 7 | Distinct units returning in elapsed days `[7, 8)` | 8 full days |
| Second week | Distinct units returning in `[7, 14)` | 14 full days |
| Return on or after day 7 through day 29 | Distinct units returning in `[7, 30)` | 30 full days |

If 18 of 60 entrants return on day 7 and 24 distinct entrants return in week two, the measures are 30% and 40%. A newer cohort with five days of observation has no day-7 estimate. Leave the immature cell blank and label the reason. Pool mature cohorts by summing their returning units and eligible units at the same age.

Keep genuine churn in the original denominator. Distinguish loss of tracking from a confirmed absence of activity. For time to first return with unequal follow-up, consider a survival curve. At each event time multiply the previous survival estimate by `1 − events / units still at risk just before that time`, starting at 1. Censored units leave the risk set after their last observation. Under independent censoring and without competing events, `1 − survival` estimates cumulative first return. Show the number still at risk and investigate informative tracking loss.

## Investigate unusual readings

Compare like periods after accounting for day of week, seasonality, exposure and planned changes. Fix the reference window before evaluating the new point.

- **Continuous values.** On historical residuals calculate the median and median absolute deviation, `MAD = median(abs(x − median(x)))`. With median 40, MAD 2 and a new value 52, the robust score is `0.6745 × (52 − 40) / 2 ≈ 4.05`. Use a cutoff calibrated on past alerts. If MAD is zero, use a domain tolerance or a model suited to discrete observations.
- **Binary outcomes.** For independent trials with stable probability `p`, approximate three-standard-deviation limits are `p ± 3 × sqrt(p(1 − p) / n)`, clipped to [0, 1]. With historical `p = 10%`, the upper limit is 19% at 100 trials and 14.5% at 400. Use binomial tail probabilities for sparse counts and account for clustering or overdispersion when variation exceeds the model.
- **Repeated events.** Compare observed counts with expected counts at current exposure. A Poisson model assumes variance equal to the mean conditional on predictors. Check excess variation, dependence and many zeros before using its limits.

Check feed completeness, duplicates, definition changes and outages first. Then isolate contributing groups and inspect representative records. Preserve valid extremes and document corrections. Backtest alert volume, missed incidents and time to detection across all monitored series. A control limit describes process variation. A target expresses desired performance.

## Forecast against a credible baseline

1. **Fix the decision horizon.** If staffing locks seven days ahead, score predictions issued seven days ahead. Record the forecast origin, available data cutoff, target interval and required aggregation.
2. **Build a regular time series.** Distinguish closures, true zeros and missing intervals. Inspect trend, seasonal lags, breaks and revisions. Use only predictors available at issue time. Future realized weather or final revised demand can leak information into a backtest.
3. **Choose benchmarks.** Try the last observed value for a stable level and the last observed matching weekday for weekly patterns. With seasonal period `s`, forecast step `h ≥ 1` from origin `t` using `y[t + h − s × ceil(h / s)]`. Repeat the last observed cycle for longer horizons.
4. **Backtest in time order.** Fit through each origin, forecast the required steps, advance the origin and repeat. Refit imputations, scaling and model choices using only data available at each origin. Reserve a final untouched interval after tuning. Include different seasons and demand levels where history permits.
5. **Score matched forecasts.** Compare identical origins, horizons and outcomes. Report missing forecasts and fallback behavior. Break out high-volume and high-cost periods. Inspect residuals by time, weekday, fitted value and lag for systematic errors.
6. **Check uncertainty.** Measure how often actuals fall inside each prediction interval and how wide those intervals are, by horizon. Describe structural breaks and sparse history. If the candidate adds little value under the chosen loss, retain the simpler benchmark.

For error `e = forecast − actual`, use mean absolute error (MAE) for typical absolute cost, mean error for signed bias and root mean squared error when large misses are especially costly. Weighted absolute percentage error is `Σ abs(e) / Σ abs(actual)` when the denominator is positive. Percentage errors can be misleading near zero. For unequal shortage and surplus costs, score each side at its own unit cost.

| Forecast for three held-out days | Values | MAE | Mean error |
| --- | --- | ---: | ---: |
| Actual | 100, 120, 80 | — | — |
| Seasonal benchmark | 90, 100, 100 | 16.67 | −3.33 |
| Candidate | 103, 118, 92 | 5.67 | +4.33 |

The candidate reduces absolute error on these three days but overpredicts by 13 units in total. Three days illustrate the calculation. Use multiple forecast origins before changing a staffing rule.

## Test the result before release

| Deliberate test | Expected result |
| --- | --- |
| Duplicate an event with the same stable ID | A duplicate is rejected or counted once. A genuine retry with its own ID follows the declared policy |
| Move an event to the exact period boundary | It appears once in the next period and balances still reconcile |
| Select a group with no exposure | The rate is undefined and the display explains why |
| Split one group into two identical-rate subgroups | The pooled rate stays unchanged |
| Add a cohort with insufficient follow-up | Mature retention results stay unchanged |
| Alter records received after a forecast origin | That historical forecast stays unchanged |
| Filter to one period or one site | Visible counts reconcile to independently calculated source totals and the comparison keeps its intended scope |

Keep the smallest failing example with the calculation, the expected result and the corrected result. Repeat the test after refreshes and changes to filters or definitions.
