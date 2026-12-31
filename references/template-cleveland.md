# Cleveland Clinic · 30-day readmissions

[Interactive design sketch](../gallery.html#cleveland) · [Breathing Mesh](../gallery.html#cleveland/mesh) · [Peer Lens](../gallery.html#cleveland/lens) · [Template chooser](../TEMPLATES.md)

Use this design when several services compete for review and the highest workload, largest adjusted ratio and widest gap to peers can each point to a different service. The two treatments share one case, one set of definitions and the same tests. The offline sketches use four synthetic cohorts to preview the treatments. The reference analysis below uses six actual published measures over one reporting window.

## Set up the evidence

The worked example uses the archived FY 2026 CMS Hospital Readmissions Reduction Program file, 1 July 2021 through 30 June 2024. The fiscal year identifies a release. It does not mean that these are 2026 admissions. Verify the [measure definitions](https://qualitynet.cms.gov/inpatient/hrrp/measures) and the [programme description](https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp) for the version in use.

- Use one row per facility ID, measure and reporting window. Read IDs as text. Keep state, facility name, eligible discharges, readmissions, predicted and expected rates, published excess ratio, footnote and field-level reporting statuses. Preserve source precision. In the example, 3,055 facilities × six measures give 18,330 rows including the focal hospital, ID 360180. Verify the focal extract against the national file. Never append it to the panel.
- Keep the six measures separate. PN covers pneumonia, AMI heart attack, COPD chronic obstructive pulmonary disease, HF heart failure, CABG coronary bypass and HK hip or knee replacement. One person may contribute to more than one cohort. Summed reported events describe workload. They cannot establish a unique patient count.
- Use the **published excess ratio** as supplied. Compare predicted divided by expected at source precision as a reconciliation check, allowing for rounding. A ratio above 1 places predicted above expected. The **modelled gap** subtracts expected from predicted in percentage points. The **peer gap** subtracts the peer median ratio from the focal ratio in ratio units. The **observed rate** divides reported events by eligible discharges. Suppressed events, missing denominators or zero volume give an unavailable rate.
- Exclude the focal ID from comparator groups. For each measure, start with all other facilities publishing a ratio. Keep hospitals with missing volume in the national ratio distribution. For each width in 10, 25 and 50, additionally require observed volume and `100 × abs(peer volume − focal volume) ≤ width × focal volume`. Include both boundaries. Reject missing focal volume and avoid division by zero. The bands are nested. Never add their counts. These exploratory matches differ from CMS payment groupings.
- Compare complete rows only for quantities that need both a numerator and denominator. Publish their count and any exclusions. For a pooled rate divide the sums across these same rows. For the median rate give each reporting hospital equal weight. Keep the two benchmarks visibly distinct. Carry missing secondary ratios through a cross-condition join as a separate outcome. A zero denominator has no percentage.
- Cache the sorted national ratios and per-condition, per-band peer IDs. Derive median, inclusive quartiles, lower, tied and higher counts, state counts, pooled numerator and denominator, plus a two-condition contingency table. Test all partitions against the underlying records. Record the source version and checksum with the snapshot.

## Choose the entrance

**Breathing Mesh** gives the service identity prominence. Use deep navy with luminous cyan and cool teal, fine type, quiet contrast around the text and a softly lit wire surface. Keep the title, interval and four compact role actions clear of the drawing. Build the organ surface, branches and floating points as independent layers. Anchor the airway and vary the lower lobes slowly with one elapsed-time breathing cycle. Use a related subject for each condition. Retain the selected cohort name in text. The illustration has no diagnostic meaning.

**Peer Lens** brings comparator choice forward. Use a cobalt field, bright focal pin and a clear circular lens with mild refraction, soft edge light and a restrained cast shadow. Draw the background pin grid, selected pin and optical surface independently. Keep the focal pin stable as the lens settles. In the analysis view the lens can cycle matching widths. Show the selected width and exact number of peers beside the comparison. The decorative dots have no one-to-one relationship with facilities. If dots represent records instead, bind each to a verified ID and provide a count and accessible equivalent.

Preserve the title, reporting dates, role actions and top-right appearance control across treatments. One role action opens the appropriate overview. Reuse a small version of the hero artwork away from reading areas. Drive animation by elapsed time, stop while hidden and keep chart geometry stable during movement. Cache expensive surfaces. On reduced motion, switch directly to the finished composition. On a narrow screen, protect the safe areas and expose the same functions without hover, swipe or animation.

## Build four views

The first screen brings related evidence together. Give the primary chart room, then use smaller linked comparisons for the strongest counterexamples. Keep explanations in anchored notes. Keep the date, unit, reference and consequential caveats visible. Use [linked comparisons](dashboard.md#linked-comparisons) and the [mobile guide](mobile.md).

| View | Starting comparison | Additional analyses by number below |
| --- | --- | --- |
| Quality director | Compare six adjusted ratios, predicted and expected rates, workload and the selected peer median. Identify priorities robust to a change in matching width. | 1, 2, 3, 5, 7, 9 |
| Service manager | Show workload with discharges, event counts and adjusted rates. Sort by either count. Keep the same count axis across services. | 3, 4, 1, 5, 6, 10 |
| Quality analyst | Start with the peer distribution, matching sensitivity, reporting coverage and an audit example. Expose lower, tied, higher and excluded counts. | 8, 7, 2, 6, 9, 10 |
| Full dashboard | Bring the comparisons together, followed by every analysis, comparison details and public facility records. | 1–10 |

Use Overview, Analysis, Comparisons and Hospitals as section links. Put the links in the role menu on compact layouts. Pair related charts on wide screens and stack them in the same reading order on phones. A record search changes only the visible list and its own download. Keep a separate download for the complete matched group.

## Ten analyses

Each design earns its place by answering a distinct comparison. The numbers identify charts for the implementation, so omit them from dashboard headings.

| Chart | Evidence and interaction | Guard against |
| --- | --- | --- |
| 1 · Priority shifts, bump chart | Rank the six services by readmission count, excess ratio and peer gap. Start rank at one plus the number strictly greater. Highlight a service across all three columns. | A line linking criteria can look like time. Label each criterion. Share tied ranks. |
| 2 · Gap to peer median, heatmap | Plot six measures × three widths on a common signed scale centred on zero. Print the signed difference. A cell sets both condition and width. | Blank data looking like equality. Display unavailable cells separately and disable them. |
| 3 · Return concentration, Pareto chart | Sort reported event counts from largest to smallest. Label each bar and cumulative share. Retain the original total when highlighting a service. | A truncated list reaching 100% or event counts being described as patients. |
| 4 · Raw return rates, paired waffle grids | Each grid represents 100 percentage points. Show the focal rate and the pooled matched rate with exact fractions. Use partial squares or explain rounding. | Treating one square as one person or the unadjusted gap as an effect of care. |
| 5 · Rate scenario, gauge | Move predicted rate by up to two percentage points in either direction in 0.05-point steps. Hold expected fixed and show the hypothetical quotient. Reset to the published ratio at zero. | Seeding other charts with simulated values. Reject invalid rates and zero expected rate. |
| 6 · Peer rate profiles, violin plot | Compare raw hospital rates on a common axis. Mark focal rate and unweighted median. The example uses a Gaussian kernel of 1.15 percentage points with each profile scaled to its peak. Use individual marks for fewer than 20 peers. | Area implying count, smoothing sparse groups or density outside 0–100%. Show sample size. |
| 7 · Relative standing, dumbbell | Pair shares of national and matched hospitals with ratios strictly below the focal value. Show matched minus national in percentage points. | Counting ties as lower or mixing in the focal hospital. |
| 8 · Ratios at or below, empirical cumulative curves | Plot the fraction at or below a movable threshold for each sorted distribution. Reset to the focal ratio. | Confusing this inclusive threshold with the strict comparison in chart 7. |
| 9 · Ratios across conditions, flow diagram | Match on the first condition only. Join those exact facility IDs to the second condition. Show groups above 1, at or below 1 and unavailable. Reconcile both sides. | Re-matching the second condition, removing missing facilities or implying patient transfers. |
| 10 · Peers by state, treemap | Size the six largest state or territory groups by hospital count. Give their subtotal and remaining count. Show the selected share against the complete matched group. | Interpreting bounded areas as national coverage, market share or a referral pattern. |

## Wire the controls

- Keep role, section, primary condition and width together in a shareable route, for example `#full/analysis/PN/25`. Validate all fields against a whitelist. Replace the active entry when selecting another condition or role. Back should reach the role entrance in one step.
- Keep secondary condition, scenario offset, cumulative cutoff, local sort and search separate. Prevent choosing the primary condition as its own comparison. On a change of primary condition, return the offset to zero and the cutoff to the new published ratio. If the prior secondary now equals the primary, switch the secondary to the previous primary.
- Give each interaction a labelled button or keyboard alternative. A tap on the overview lens for analysts or the full view can cycle widths. Other artwork taps can cycle conditions. Mirror the action in the filter menu. Distinguish vertical scrolling from horizontal swiping and suppress the duplicate click after a swipe.
- Export the six conditions at the selected width with the relevant denominators and missing counts. Include the active scenario and threshold with the selected observation only. Give simulated fields separate names. Export public facility IDs as text. Keep search results, all peers, analysis figures and the PDF distinct in one document menu.

## Decision paper

Lead with the priority and its most important exception. The following are arithmetic checks for the archived case. Recreate them from the relevant release before adapting the recommendation.

1. Heart failure contributes 242 of 470 reported events across the measures, with an excess ratio of 0.8795. Heart failure, heart attack and pneumonia together account for 397 of 470, or 84.5%. A capacity review and an adjusted-outcome investigation can reasonably start with different services.
2. Pneumonia ranks third on count, first on ratio and second on the peer gap at ±25%. The 72 returns across 327 discharges give 22.02%. The 610 peers report 31,249 across 195,807 discharges, or 15.96%. The predicted and expected rates are 20.3221% and 18.7878%. Their difference is 1.5343 percentage points. The published ratio is 1.0817. Keep this separate from the observed rate difference.
3. At ±25% the heart-attack gap of +0.09365 exceeds pneumonia's +0.0857. At ±50% the comparison reverses to +0.0772 and +0.0859 respectively. The focal ratios stay fixed. The changed comparator medians explain the reversal. Report both services when choosing what to investigate.
4. Of the 610 pneumonia peers, 147 have published ratios above 1 on both pneumonia and heart attack. Another 80 have no published heart-attack ratio. A comparison restricted to known secondary ratios would use a denominator of 530. State the denominator with each share.

The published panel can identify a workload concentration and a benchmark effect. It cannot resolve the cause of an individual return or prove a service failure. For a proposed local investigation, have the quality lead define an eligible sample, obtain authorised records and compare documentation completeness and discharge pathways for similar returning and non-returning episodes. Check case mix, timing and missing documentation before attributing a difference to care. Keep patient-level evidence restricted. If a credible process gap persists, design a monitored pilot with a comparator and guardrails. If the signal disappears under a plausible alternative definition, revisit the measurement or widen the review.

Use the [decision paper guide](decision-papers.md#refresh-a-published-analysis) to separate evidence, unresolved causes, proposed actions, ownership and the rule for reconsidering the recommendation. Include exact reporting dates, comparison width and source definitions beside the printed evidence.

## Acceptance

1. Recalculate six measures × three widths independently. Check the focus exclusion, nested match sets, ratio-only rows, missing counts, complete-case denominators, ranks and inclusive quantiles. For pneumonia at ±25%, 527 matched facilities have a lower ratio and 83 a higher ratio. The focal hospital ranks 84th of 611 with the highest ratio first. For COPD at ±25%, one of 563 peers ties, so 418 are strictly lower and 419 are at or below.
2. Exercise ten charts × 18 states × two visual treatments in the full view. Compare the displayed labels, marks, accessible values and CSV to an independent calculation. Repeat one case in each specialist view. Check the same condition under different roles and both directions of the cross-condition join. Changes in peer width must leave focal counts and reported ratios unchanged.
3. Check all four role journeys on desktop and phone, both themes and reduced motion. Verify keyboard controls, reset, deep links, search, download scope, safe-area placement, overlay dismissal and Back. Test tiny samples, missing values, exact ties and empty results. Confirm that static fallback artwork still leaves the data usable.
4. Rebuild the brief and both dashboard editions. Extract each package and check embedded reports, source links, chart labels, CSV and checksums from a fresh directory. Record any limits on verification and keep previous releases recoverable. See [release and monitoring](release.md).
