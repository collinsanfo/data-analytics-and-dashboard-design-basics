# Ryman · Poolside to Banquet

[Interactive design sketch](../gallery.html#ryman) · [Template chooser](../TEMPLATES.md) · [Portfolio KPI check](../scripts/verify_resorts.py)

Use this design when management needs to separate growth across a portfolio from performance at one location. It also works for stores, venues and branches. Start with the difference that could change a decision. In the five-resort study, revenue grew in 2025 while operating income fell. A credit in the comparison year changed the interpretation. At one property, a higher room rate concealed a substantial occupancy decline.

The gallery uses synthetic data. The figures and interactions below describe the independent 2023–25 study of Ryman Hospitality Properties. The public sketch illustrates the design idea. Source reports, production artwork and the full dashboard have separate provenance.

## 1. Set the scope before calculating a total

The five properties are Gaylord Opryland, Palms, Texan, National and Rockies. Freeze the property list and fiscal calendar. Record openings, acquisitions, temporary closures and changes to reporting definitions. Use property IDs where names can change. Identify any missing property in a comparison before reporting portfolio growth.

| Evidence | One row represents | What to verify |
|---|---|---|
| Annual results | One property and year, 15 rows | Reconcile rooms, food and beverage, and other revenue to the total. Subtract operating expenses to recover operating income. Retain the sign of any expense credit. |
| Quarterly results | One property, year and quarter, 60 rows | Use three-month columns in Q1–Q3 filings and the fourth-quarter results release. Compare sums of four quarters with annual revenue. Check cumulative disclosures separately. |
| Matched changes | One property and quarter across adjacent years, 40 pairs | Join on property, quarter and prior year. Require both observations. The first 20 quarterly records have no earlier comparison. |
| Group disclosures | One published population, measure and period | Keep Hospitality bookings, same-store activity and fee income separate from the five resorts. Document changes in coverage. |

Use the [2025 Form 10-K, Item 7](https://www.sec.gov/Archives/edgar/data/1040829/000110465926019035/rhp-20251231x10k.htm) as the annual reference for this example. Retain the filing, table number, row label, column heading, date and source unit for each extracted figure. Store money in its source units, here US dollars in thousands for statement amounts and dollars for per-room measures. Select either annual or quarterly rows before summing. Never add a year to its constituent quarters.

For a separate arithmetic check, prepare a CSV with `resort,year,revenue,expenses` and one row per resort-year in common monetary units. Run `python scripts/verify_resorts.py --self-test` and use the [checker](../scripts/verify_resorts.py) on the extract. Reconcile membership, amounts and combined margin with the displayed totals. An arithmetic match cannot establish that the correct source column was selected.

## 2. Give each room key a distinct purpose

| Key | Decision | Opening comparison | Evidence that could change the decision |
|---|---|---|---|
| 01 · Portfolio director | Choose where to investigate margin pressure. | Rank properties by a selected annual measure. Compare room and non-room revenue changes with margin. | Removing the benefit of a prior-year credit changes the direction of income growth. Review the expense records before prescribing a cut. |
| 02 · Revenue manager | Choose a quarter for a limited offer. | Four occupancy rings on a common 0–100% scale, paired with daily rate and room revenue per available night. | A recurring occupancy low may coincide with high prices, unavailable rooms or group blocks. Check capacity and contribution before discounting. |
| 03 · Commercial analyst | Identify which business line warrants investigation. | A plate rim divided into three revenue streams. Select a segment to read its share, amount and change. | A department can explain more than the net decline when other departments grow. Verify the offsets and customer mix. |
| 04 · Full dashboard | Move from the portfolio result to an exception and its source. | Four financial KPIs first, then a property photograph and a five-by-four quarter grid. | Compare the selected resort with the same period a year earlier. Follow the relevant specialist analysis and export the underlying observations. |

### The first screen

Put **Revenue**, **Operating expenses**, **Operating income** and **Operating margin** in reading order above the photograph and grid. Keep the scope, selected year and comparison year beside them. Divide combined operating income by combined revenue. Averaging hotel margins gives small properties the same influence as large ones. An undefined denominator produces an unavailable result.

- Use the five-property annual scope by default. In 2025 the four readings were $1,799.356m, $1,375.034m, $424.322m and 23.58%. Compare unrounded totals before formatting. The corresponding changes were +2.79%, +3.74%, −0.18% and −0.70 percentage points. An expense increase deserves a neutral cost label.
- One tap on the property name beside the portfolio choice switches to occupancy, average daily rate, room RevPAR and total RevPAR. RevPAR means revenue per available room night. Daily rate uses sold nights. Total RevPAR includes non-room activity. Ryman includes out-of-service rooms in availability. Do not combine site rates without the required night counts.
- A quarter tile changes the photo, resort, quarter and detailed selection together. Keep the portfolio figures annual. In property mode compare Q3 2025 with Q3 2024, for example. Express occupancy and margin changes in percentage points. For 2023 leave the unavailable comparison blank.
- Each KPI opens its three-year history, exact amounts, active period and a short definition. Reuse the photograph and grid while the figures change. Place detail beneath its trigger when space allows and beside it in short landscape layouts. Dismiss on Escape or outside input, restore focus and prevent layout shifts.
- On phones use two columns and two rows for the four figures. Make them visible without scrolling. Keep the quarter grid readable further down. Check long property names and negative changes. Use real, credited photos, a quiet overlay under text and a small linen fold clear of amounts and controls. Include credits and licences with the study.

## 3. Add a chart only when it answers a new question

For each addition record the unit, denominator, selection, comparison and a decision the existing views leave unresolved. The following seven comparisons complement the opening views. Use a subset when the available evidence is narrower.

| Owner and chart | New comparison | Encoding, interaction and check |
|---|---|---|
| Director · Weighted Voronoi | How much does one property influence the portfolio? | Area measures share of revenue or income. Select a cell to recalculate margin from the other four properties. Check polygon areas against shares and use a signed alternative if values can be negative. This is a sensitivity test. |
| Director · Bump chart | Which leaders held their ranking? | Order each year's values separately. Highlight a property across years and show its amounts. Specify a tie rule. A large rank change can arise from a tiny monetary gap. |
| Manager · Parallel sets | How often did rate and occupancy changes offset one another? | Width counts matched observations passing through rate, occupancy and room RevPAR directions, in that order. Select a band for its cases and filings. Reconcile each stage to the filtered population. Handle unchanged results explicitly when present. |
| Manager · Box and whisker | Is a low quarter unusual within this property? | Use 12 quarterly values per property. Interpolate quartiles at sorted index `(n − 1) × p`. Whiskers show minimum and maximum. Overlay four selected-year points. The spread includes seasonality. |
| Analyst · Chord diagram | Which resorts account for most of a department’s sales? | Ribbon weight is a dollar amount. Selecting a ribbon updates property and department on the plate. Divide by department sales for exposure and by property sales for mix. Reconcile both sets of totals. |
| Analyst · Quadrant plot | Where did total RevPAR move against room RevPAR? | Pair the two changes on zero-centred axes. Use diamonds for opposite signs and offer a filter. Export all matched rows in scope with a visibility flag. A filter with no matches shows an empty state. |
| Full · Nightingale rose | Which small net changes conceal large offsets? | Eight equal-angle quarters show gross gains and gross losses by area. Scale squared radii to dollars, allowing for any inner radius. Select a wedge to see all five signed changes. Gains less loss magnitude must equal the net. |

Share resort and quarter controls between the parallel sets and quadrant view. Keep the two year pairs visible when the annual selector changes. Give all three-year comparisons their own period labels. Make every mark reachable by keyboard, focus and touch. Provide exact text values, a compact chart menu and CSV exports with the same scope as the marks.

## 4. Turn the findings into tests

**Income sensitivity.** Revenue rose $48.811m against $49.568m of extra operating expenses. The $0.757m reported income decline becomes a $4.643m increase if the $5.4m Tennessee franchise tax refund is removed from Opryland’s 2024 income. Keep the original result visible and isolate the adjustment to this comparison. Carrying the adjustment into reported KPIs would change their meaning.

**Rate and occupancy.** Let A be average daily rate and O be occupancy as a fraction. Split the room RevPAR change into `(A1 − A0) × (O1 + O0) / 2` and `(O1 − O0) × (A1 + A0) / 2`. Reconcile the remainder to published RevPAR. Texan’s 2025 bridge was +$4.68 from rate, −$12.28 from occupancy and −$0.18 from rounding, a $7.78 decline. The interaction is shared equally.

At $259.13 per occupied night, about 72.8% occupancy would reproduce the prior $188.58 room RevPAR. Treat that as a threshold. A scenario cannot predict how demand responds to price. Reset assumptions when the property or period changes. A possible six-week trial randomises dining credits across comparable open dates and tracks incremental room and dining contribution after incentives and displaced bookings. Check renovation schedules and group blocks first.

**Commercial limits.** At Opryland the $12.279m food and beverage decline exceeded the $11.448m net decline. Check attendance, spend and event mix before attributing the result. The wider Hospitality portfolio includes an acquisition excluded from same-store bookings. A reported increase in cancelled nights and fees combining attrition with cancellations cannot support a cancellation rate.

## 5. Animate the setting and preserve the reader’s place

Use numbered physical key fobs as semantic buttons. Lift the focused key and open its role on one activation. Keep a single appearance control at top right. Daylight and evening share the data, controls and route state.

1. **Poolside.** Animate water, the inflatable ring, shade fabric, foliage and rope independently. Dragging the ring generates ripples. On release apply drag, a restoring force and boundary contact. Let role selection direct the camera toward the relevant object or pull back for the portfolio.
2. **Banquet.** Place the tray, lid, plate, hand rigs and highlights in one coordinate system. Close the reaching fingers around the handle before lifting. Keep the lower hand supporting the tray. Reveal five glints, four quarter marks or the three revenue segments according to role. Use the actual opening mix for any data-bearing geometry.
3. **Transition.** Use one reversible progress value. In the study the 1.34-second journey lifts the selected key during the first 39%, fades the rack from 24% to 62% and brings the prepared dashboard into view from 51% to completion. Reverse from the current frame on interruption. Prewarm the other scene during idle time, pause hidden work and keep controls independent of WebGL. Use a stationary fallback and direct entry with reduced motion.
4. **Return.** Push one history entry when opening a key. Replace that entry on role changes. Keep compatible filters. Close an open note before handling Escape as a return. Back returns to the keys. Forward within the same visit restores scroll, controls and scenario values. A fresh key starts at the top. During a photo swipe, reverse the active animation from its current position and retire outgoing layers once settled.

## 6. Verify the release

- Recompute every headline and history row independently. Exercise all annual and quarterly property selections, missing prior years, role changes, exclusions, empty filters and scenario endpoints. Confirm each export against source rows. Preserve published figures in the PDF, text and downloaded brief.
- Render both themes in portrait, landscape and desktop layouts. Check all four KPIs before scrolling, all three history rows, safe areas, accessible focus and stable chart positions. Interrupt entry and return, swipe then immediately select a different tile, and scroll out of each chart and back in both directions. Check that the selected photograph, value, credit and highlighted tile agree.
- The reference release checked 75 resort periods, 104 three-year detail views and 20 simulated viewport sizes. Its offline browser checks included 14 rapid swipe-and-tap sequences and 87 chart downloads. These counts describe the fixture. Derive coverage from the replacement dataset and available interactions.
- Tie each test result to the shipped HTML digest. Verify all embedded files offline, test external citations separately, extract the package and rebuild from the archived inputs. Compare checksums and record any unavoidable differences. The [release guide](release.md) covers delivery and follow-up.
