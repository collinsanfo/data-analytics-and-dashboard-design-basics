# Visual analysis

Design the comparison before choosing a chart. Write the decision the reader needs to make, the two values they need to compare and the evidence that could change their mind. For a staffing review, the longest queue, the busiest hour and the share of callers waiting over ten minutes could all point to different shifts.

Sketch two versions using real labels, the largest value and the smallest credible gap. Ask a reader to identify the difference, its size and its unit. Keep the version that makes the correct comparison easiest. A two-row table often wins when the task is to verify exact amounts.

- [Choose the comparison](#choose-the-comparison)
- [Specify what each mark means](#specify-what-each-mark-means)
- [Use colour and state deliberately](#use-colour-and-state-deliberately)
- [Work through retail returns](#worked-example-of-retail-returns)
- [Test the rendered comparison](#test-the-rendered-comparison)

For several comparisons in one reporting window, see the [Cleveland Clinic chart guide](template-cleveland.md#ten-analyses). It pairs ten chart types with decisions, marking rules, controls and checks. Use only those that add evidence to the current case. Check [linked comparisons](dashboard.md#linked-comparisons) when a single screen would otherwise hide the counterexample.

## Choose the comparison

| Reader needs to | Start with | Use an alternative when | Check for a misleading reading |
| --- | --- | --- | --- |
| Rank categories | Sorted horizontal bars | A table with in-cell bars supports exact lookup and long names | Show ties, sample sizes and the scope of any top list |
| Compare two periods | Paired bars per group | Signed change bars reveal small gains and losses across many groups | Keep both original values beside each change |
| Judge progress against a target | A bar with a labelled target tick | A variance table works better for several targets with different units | Show whether higher or lower is favourable and which target applied |
| Find patterns over time | A line for connected measurements, columns for interval totals | A calendar heatmap reveals weekday effects or repeated peaks | Preserve gaps and unequal elapsed time. Two snapshots alone cannot establish a trend |
| Locate the busiest period | Columns at the staffing interval | An hour-by-day heatmap reveals recurring peaks | A daily mean can conceal a short overload. Display the peak time and count |
| Compare shares | Aligned 100% stacked bars with totals | Separate bars give middle segments a common baseline | Parts must be exclusive, complete and nonnegative. Keep the denominator visible |
| Reconcile a change | Waterfall from opening to closing value | A signed contribution table makes small offsets easier to audit | Sum the movements at full precision. Show unexplained differences explicitly |
| Inspect a distribution | Histogram with common bin edges | A cumulative share curve answers threshold questions. A box plot compares many groups | Label bin boundaries or whisker rules. Show individual observations for tiny samples |
| Investigate association | Scatterplot with one mark per observation | A binned count grid reveals overlap in dense data | Identify shared denominators, outliers and changes in group mix before interpreting a slope |
| Diagnose conversion | Ordered stage bars with eligible counts | A transition matrix reveals repeats, skips and returns | Distinguish share of entrants from share of the preceding stage |
| Compare retention | Cohort heatmap by elapsed age | A same-age bar comparison isolates one milestone | Mask ages that cohorts have yet to reach. Keep the original cohort size visible |
| Trace transfers | A source-by-destination matrix | A flow diagram helps follow a few dominant paths | Reconcile inflow and outflow. Repeated visits can count the same person twice |
| Allocate across places | A shaded region map for rates with comparable exposure | Use proportional symbols for counts or a ranked table for precise ordering | Large areas dominate visually. Verify boundary versions, coverage and small populations |
| Judge uncertainty | Estimates with labelled interval bars | A forecast band shows uncertainty over time. A scenario table shows chosen assumptions | Name the interval, horizon and method. A scenario range carries no probability by itself |

Use the [analysis methods](analysis-methods.md) to define each quantity before plotting. When a comparison requires the reader to subtract several values mentally, calculate and label that difference.

## Specify what each mark means

Keep a short specification alongside the calculation. Record the row key, grouping, numerator, denominator, unit, period, cutoff, sort rule, scale limits, reference value and action on selection. A reviewer should be able to reconstruct one mark without seeing the chart.

- **Position and length.** Put comparable quantities on a common axis. Start magnitude bars at zero. Centre signed deviations on zero and label the reference. For close levels on a cropped line scale, show the range clearly and give the absolute change. Preserve the same limits across panels intended for visual comparison.
- **Scale and time.** Use proportional time spacing. Mark changes in definition or collection coverage. For positive values spanning orders of magnitude, a labelled logarithmic axis can reveal ratios. Explain that equal steps represent equal multiples. Never silently discard zero or negative values.
- **Units and precision.** Put the unit on the axis or column heading. Name the currency, price basis and period where relevant. Plot a percentage once. A formatter expecting fractions needs `0.125` to show 12.5%. Calculate differences before rounding and give enough digits to explain apparent ties.
- **Area and shape.** Encode quantity by area when using circles. A fourfold count doubles the radius. Avoid perspective, decorative volume and variable-width bars unless width carries an explicit measure. Pair area comparisons with labelled values.
- **Exposure.** Attach counts to rates. Keep group weights visible when they change. For overlapping membership, calculate the unique total independently. Stacking the groups can overstate the population.
- **Evidence.** Label an actual, a target and a projection separately. Mark the forecast origin and distinguish the projected segment by stroke pattern and text. Give uncertainty in the same units as the estimate. For a decision about a difference, calculate uncertainty for that difference using the [appropriate design](decision-testing.md).

**Counterexample.** Two independently scaled axes can make revenue and complaints rise in parallel. Put them in aligned panels with a shared time axis. If the concern is service quality as demand grows, add complaints per 1,000 fulfilled orders and inspect changes in the reporting process.

## Use colour and state deliberately

Use distinct hues for named groups, an ordered lightness ramp for increasing quantities and a diverging ramp for deviations around a meaningful reference. Label the midpoint and endpoints. Preserve category colours across filters and sort orders. When filtering changes a colour scale, disclose the new limits or lock them across comparable views.

| State | Visible treatment | Behaviour to verify |
| --- | --- | --- |
| Observed zero | Label the baseline or cell with 0 | A positive denominator and zero events still produce a valid 0% |
| No eligible observations | Show “No eligible units” | Suppress the rate and its comparison. Offer a way to widen the scope |
| Missing or delayed data | Leave a gap with a reason and last complete date | No connecting line or automatic zero fill |
| Follow-up still open | Pattern or outline with a maturity date | Exclude the incomplete result from like-for-like rankings |
| Restricted value | Display “Withheld” where permitted | Check details, exports and totals for accidental disclosure by subtraction |
| Selected or focused mark | Use an outline, direct label and separate focus indicator | Preserve the underlying status encoding and expose selection to assistive technology |

Define whether selecting a mark **highlights** records or **filters** them. A highlight preserves the comparison base. A filter recalculates the eligible population and any dependent rates. Test hiding a series in a 100% stack. If the shares renormalise, label them as shares of visible categories. Preserve original shares when the decision requires a fixed denominator.

Provide a short text finding and a table with proper row and column headings, units and equivalent scope. Give dense plots a keyboard-accessible route through groups or a searchable table. Expose any tooltip detail on focus or tap. Test the chart without colour, inspect contrast in both themes and verify the reading order with a screen reader. A reader should be able to recover the decisive comparison with the graphic hidden.

## Worked example of retail returns

Use the [synthetic returns case](../examples/returns/README.md). Each bar represents returned units divided by eligible delivered units for one delivery week and one follow-up window. Delivery counts as day 1. Both weeks have full 30-day observation through 17 February 2025.

**Suggested title** — The 30-day return rate rose by 7.5 percentage points.

Draw two groups of horizontal bars, one group per window, with the earlier week first in each. Use a shared 0–35% scale to accommodate the category drill-down. Label each bar with its delivery week, percentage and counts. Keep both windows visible so an early reading cannot hide the reversal.

| Window | 6–12 January 2025 | 13–19 January 2025 | Change |
| --- | --- | --- | --- |
| 30 days | 5/40 = 12.5% | 8/40 = 20% | +7.5 percentage points |
| 14 days | 5/40 = 12.5% | 4/40 = 10% | −2.5 percentage points |

Read only the `All` rows from `generated/rates.csv` for this view. The file stores `rate_pct` in percentage units. The two windows overlap. Stacking them would count early returns twice.

**Inspect the increase.** At the first week's rates, changing apparel's share of deliveries from 25% to 50% raises the overall rate from 12.5% to 15%. The apparel rate then rises from 20% to 30%, taking the overall rate to 20%. A waterfall can show the +2.5-point mix effect and the +5-point within-category effect. Label the intermediate 15% as a calculated comparison. Only four orders contribute to each week. Review the four apparel units returned on days 15–30 before considering a policy change.

**Check an attractive error.** Averaging the first week's apparel and accessories rates gives 15%. That assigns the two categories equal weight. The actual first week had 10 apparel units and 30 accessories, so the correct overall rate is `(2 + 3) / (10 + 30) = 12.5%`.

## Test the rendered comparison

1. Trace one mark to source rows. Line L09 contributes six delivered units, two returns by day 14 and three by day 30. Its two events must leave the denominator at six.
2. Select apparel. The 30-day bars should read 2/10 and 6/20. The 14-day bars should read 2/10 and 2/20. Verify the headline, scale, text equivalent and export all reflect the selection.
3. Filter to accessories. The 30-day rate stays at 10% while returned units fall from three to two. Check that the labels convey both facts. Reset and confirm the original reversal.
4. Exercise zero, missing, withheld and incomplete states on permitted test data. Verify the marks themselves, legend, accessible table and exported values. Record the expected result, observed result and remaining gaps. Separate [dashboard navigation checks](dashboard.md) and [mobile layout checks](mobile.md) from checks on the numbers.

## Adding depth without repeating a chart

Before adding a view, record its decision, grain, comparison, encoding, interaction and the action that could change. Reject a second depiction of the same result unless it improves access or exposes a distinct test. [Poolside to Banquet](template-ryman.md) shows how a change in rank, dependence on a single property and offsetting quarterly movements lead to different investigations.

Test visual geometry as well as labels. For a fixed-angle rose, sector area is proportional to squared radius. If the centre is hollow, interpolate the squared radius above the hole before taking a square root. Reconcile both sides of any flow and check ribbon membership after filtering. Expose exact amounts on focus or tap. Keep a useful static reading when motion is reduced.
