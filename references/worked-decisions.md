# Worked decisions for Terminal and Campus

Use the figures below to test the saved editions. Recalculate them for a new edition. For each decision, connect a named owner to one comparison, a competing explanation, an evidence request and a condition for reversing course.

## ADM Terminal — should procurement cut orders?

### Recover the comparable series

Use the C8 [SEC Companyfacts](https://data.sec.gov/api/xbrl/companyfacts/CIK0000007084.json) snapshot for CIK 0000007084. Keep accession, concept, unit, period, filing date and form in the audit. For each quarter-end balance, take the latest 10‑Q or 10‑K presentation for that concept and date. Convert dollars to millions once. Never sum balances across dates.

December 2023 is a useful test. The original and comparative presentations both total $11,957m, but raw materials went from 45.79% to 16.26% when market inventories were separated. Keep the old basis visible in **Filings**, leave the missing split blank and use eight quarters in 2024–25 for seasonal comparisons. Calculate market inventory as total less raw and finished on the split basis and tie it to the inventory note.

### Make three independent checks

1. **Movement.** From September to December 2025, inventory rose from $8,700m to $10,369m. Market inventories contributed $1,417m, raw materials $126m and finished goods $126m. Verify `1,417 / 1,669 = 84.9%`. The closing market share was instead `6,222 / 10,369 = 60.0%`. Use that share for the silo. Working capital moved by `1,669 − 1,436 − 266 = −33` million after other current assets and liabilities.
2. **Cash.** Use the original period filings for flows. Subtract nine months from the full year to isolate Q4. Operating cash was `5,452 − 5,765 = −313` million. Verify the signed bridge independently with `602 − 2,565 + 1,650 = −313`. Ask the controller to reconcile the $15m difference between the inventory build and the $1,654m cash use. Compute inventory days as mean opening and closing inventory times actual days divided by product cost. Toggle prior quarter and prior year. Q4’s 50.58 days rose 6.21 sequentially but fell 0.40 year over year, calculated before rounding. Two harvests give limited evidence of seasonality.
3. **Risk.** Check the [September filing](https://www.sec.gov/Archives/edgar/data/7084/000000708425000052/adm-20250930.htm) against the [annual fair-value note](https://www.sec.gov/Archives/edgar/data/7084/000000708426000011/adm-20251231.htm). Level 2 added $1,160m and Level 3 added $257m. Only Level 3 supports the detailed breakdown of net purchases, unrealised gains, realised gains and transfers, `163 + 252 + 60 − 218 = 257`. Keep the gross valuation stress separate from hedged risk and settlement cash. Leave unavailable comparators blank and identify annual evidence by year.

### Decide what to test

In **Terms**, shift 25% of $256m settled for 14 days. The $64m principal remains payable. At 5%, `64,000,000 × 0.05 × 14 / 365` saves at most about $123,000 before fees if it displaces borrowing. Test earlier payment, zero interest and reset. Never add the purchase-obligation scenario because invoices may overlap.

Keep schedules during a proposed four-week review. Match site and commodity ledgers to receipts, contracts, quantities and prices. Revalue opening quantities at closing prices, isolate volume, grade, currency and timing, then check hedge settlements. Require balanced ledgers, owners for residuals and a proposed 95% explanation threshold. Route valuation to risk. If timing dominates, trial staggered receipts with supplier consent for one order cycle at one site. Stop if service slips or costs outweigh funding benefits.

## Stony Brook Campus — what should grow, rotate or close?

### Reconcile the population

Use C9, the [14 March 2025 workbook](https://www.stonybrook.edu/irpe/_media/Credit_hours/Registrations%20by%20Course.xlsx), sheet `Reg Trend`. Keep source row, school, department, code and title. Twenty-five school, department and code combinations have multiple titles. Separate subtotal rows and reconcile 6,753 listings to all 1,243 published totals over 11 years. Count registrations, allowing several per student. Preserve blanks.

For each adjacent pair and selected school, recompute both annual totals from all observed rows. Rank gains and declines only where both counts exist. In 2024–25 the 3,458 continuing listings contributed `30,740 − 18,252 = 12,488`. Add current-only registrations and subtract prior-only registrations. Verify `12,488 + 8,989 − 8,902 = 12,575`, matching `257,183 − 244,608`. Of 525 current-only listings, 393 appeared earlier. A missing year cannot prove closure.

### Test the shortlist against exceptions

| Screen | Expected result | Decision check |
| --- | --- | --- |
| Two increases, latest at least 300 | Five listings, +1,898. Thresholds 250 and 200 give nine and fourteen. | Trace SBU 102 to row 6840, 2,863 → 3,093 → 3,604. Exclude PSY 103’s +469 rebound from sustained growth. |
| Four strict declines, five complete counts | 54 of 2,757, down from 7,093 to 4,133 | Check substitution. CHE 321 lost 264 while alternative CHE 331 gained 81. Obtain cohort routing before attributing the change. |
| Two declines from at least 25 to ten or fewer | 16 listings, 531 → 128 | Protect required EEO 301 and prerequisite MAE 501. Consider rotation for AAS 217 only after checking each affected cohort’s route to graduation. |

Show insufficient history for early years. Recompute the scoped CSV and compare each course against its department excluding itself. SOC 310 lost 454 over two years while the rest of Sociology gained 155. Request sections offered, timetable changes and occupied places. Require an equivalent route, costed teaching for remaining students and no graduation delay before withdrawal.

### Find the binding constraint

- **Teaching.** Match attempted credits by school, department and year. Applied Mathematics added 5,007 credits. Keep annual credits per fall faculty equivalent at campus scope. Request assignment hours and releases before reallocating staff.
- **Access.** PHY 133 and 134 added 532 registrations. Over two weeks, deduplicate eligible waits, check viable alternatives, linked sections, equipment and supervision. Add capacity only for confirmed constraints. Reverse if equivalent-date waits persist or displacement rises. Request grades, attempts and progression separately.
- **Careers.** Let year selection change completions. Keep historic earnings and Long Island’s 2022–32 projections dated independently. Nursing’s 2,786 annual openings include 2,010 replacements. Seek employer commitments, placement limits and cost per completion within 30 days before proposing expansion.
- **Savings.** Keep fixed examples independent of school and period filters. Two avoidable $6,000 contracts less $3,000 support yield $9,000. With no avoidable contracts the change costs $3,000. Check signed costs before budgeting.

## Rebuild the decision paper

Use the [decision paper guide](decision-papers.md). Freeze the dates and source population. Recompute the decision, one adverse case and the exact changed rows independently. Trace every recommendation to the check that would reverse it. Compare the rendered document against the exported dashboard selection. For a runnable synthetic example of a decision changing with the observation window, see [unit returns](../examples/returns/README.md).
