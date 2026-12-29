# Should retail operations change the return policy?

## Decision note · 17 February 2025

**Keep the policy in place and review late apparel returns.** In this synthetic
shop, customers returned 8 of 40 units (20%) from the second delivery week,
up from 5 of 40 (12.5%) in the first. The increase was **7.5 percentage points**.

| Delivered in 2025 | Apparel | Accessories | All units |
|---|---|---|---|
| 6–12 January | 2/10 (20%) | 3/30 (10%) | 5/40 (12.5%) |
| 13–19 January | 6/20 (30%) | 2/20 (10%) | 8/40 (20%) |

Apparel rose from 25% to 50% of delivered units. Holding the first week's
category rates fixed, the new mix gives 50% × 20% + 50% × 10% = 15%.
That explains **2.5 points** of the increase. The higher apparel return rate
adds **5 points** at the new mix. Accessories held steady.

**An earlier cutoff reverses the result.** At 14 days the same weeks show
5/40 (12.5%) and 4/40 (10%), a drop of 2.5 points. Four apparel units from
the second week came back on days 17, 21 and 30.

Only four orders contribute to each week. The records lack return reasons,
and unresolved records could change the counts. The breakdown cannot establish
a cause. The operations lead should check receipts and reason codes for orders
O05, O06 and O07, resolve the unmatched records with the data owner, then
repeat the comparison after the next two weeks have full follow-up.

## Reproduce the result

Run these commands from the repository root with Python 3.10 or later.
The example runs offline and uses only the standard library.

```sh
python examples/returns/run.py
python -B examples/returns/test_run.py
```

The three hand-authored [source files](raw/) stay unchanged. Each run
rebuilds four CSVs in `generated/` next to the script.

| Output | What to check |
|---|---|
| `row_audit.csv` | Each source record has a status. Row 1 is the header. |
| `eligible_lines.csv` | Sixteen unique lines carry 80 units across eight orders. |
| `rates.csv` | Divide returned units by delivered units. Select either category rows or the `All` total for a single window. |
| `drivers.csv` | Sum mix and within-category changes across categories for one window. Both columns use percentage points. |

## Counting rules

Each order has one delivery date. Each item line belongs to one order and one
category. A return event records units received against one line. The shop
assumes records are complete through 17 February 2025 in local calendar dates.
Delivery counts as day 1. Include days 1–30, assign the result to the Monday
of the delivery week and keep the same eligible lines for the 14-day check.
The 19 January delivery has 30 observed days. The 20 January delivery has 29.

Sum valid events by line before joining to delivered quantities. Keep lines
with zero returns. For example, events R05 and R06 return two units and one
unit from L09. Its denominator stays at six. Compute each overall rate from
the summed counts. The mix calculation changes category shares first, then
category rates, so the two effects add to the observed change.

| Source | Raw rows | Included | Excluded by scope | Quarantined |
|---|---|---|---|---|
| [Orders](raw/orders.csv) | 11 | 8 | 2 | 1 |
| [Item lines](raw/lines.csv) | 20 | 16 | 2 | 2 |
| [Return events](raw/returns.csv) | 13 | 8 | 2 | 3 |

Scope exclusions cover a cancellation, an immature delivery, their child
records and a day-31 return. Quarantine removes the extra copies of O01 and
R09, a zero quantity, two unmatched references and a return before delivery.
The valid delivered line for that last event stays in the denominator.
Conflicting records under one ID or returns above delivered quantities halt
the analysis for investigation. The tests exercise both failures on copies.
