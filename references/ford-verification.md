# Ford recall review verification

Use this example when a single event spans products, sites or categories. A recall has one reported population even when it appears on hundreds of detail rows. The same issue arises with orders and items, incidents and services, or grants and recipients.

The figures below are regression targets for one historical US filing extract. Acquire the source separately. A newer release can revise dates, descriptions, remedies or populations. Reconcile those changes before accepting new figures.

## 1. Freeze the evidence

Obtain the [NHTSA post-2010 recall archive](https://static.nhtsa.gov/odi/ffdd/rcl/FLAT_RCL_POST_2010.zip) through the [NHTSA data catalogue](https://www.nhtsa.gov/nhtsa-datasets-and-apis). Preserve the original ZIP, member name, source URL, byte length, checksum, retrieval time and any independently known file or copy dates. Retain the [field guide, appendix A](https://static.nhtsa.gov/odi/ffdd/rcl/Import_Instructions_Recalls.pdf#page=12) with the schema version used.

| Evidence | Ford reference |
|---|---|
| ZIP member | `FLAT_RCL_POST_2010.txt`, dated 20 December 2026 |
| Local copy recorded | 27 December 2026 |
| ZIP length | 15,163,615 bytes |
| ZIP SHA-256 | `b49763669f5dc54389dd5477c44a558d41caf28eda508cd20b3925313245dde6` |
| Full member | 249,932 tab-delimited rows and 15,515 campaign IDs across manufacturers |
| Ford selection | 266 campaigns and 5,161 vehicle-component records |

The copy date describes the analyst’s snapshot. The member timestamp describes the file. Neither determines the reporting period. The older guide describes 24 fields. This extract has 29. Inspect the observed schema, confirm field positions and preserve extra columns. Stop on a changed layout until the parser is reconciled.

Use one-based field positions for this extract. Select **Ford Motor Company** as the filer in field 8, vehicle reports `V` in field 11, and receipt dates in field 16 from 1 January 2023 through 31 December 2025. Parse source dates as `YYYYMMDD`. Keep model year as a code. Filtering on make alone would miss Lincoln and could admit reports filed by other companies. Field 17 is record creation. Campaign 23V905000 was received on 22 December 2023 and created on 8 January 2024. It belongs in 2023.

## 2. Establish what each row counts

Build three related tables. Save row counts, key checks, hashes and discrepancies before calculating any totals.

| Table | Key | Required checks |
|---|---|---|
| Campaigns | Campaign number, field 2 | 266 unique IDs. Before collapsing rows, require agreement on manufacturer campaign code, potential units, receipt and notice dates, defect and remedy. Reject conflicting repetitions. |
| Vehicle components | Record ID, field 1 | 5,161 unique IDs. Reconcile campaign, make, model, model-year code and full component description to every raw record. Keep all 58 make-model labels, including source variants. |
| Campaign families | Campaign and family | Take the trimmed first segment of field 7 before the first colon. Deduplicate these pairs. Reconcile 294 pairs across 26 families to the detail records. |

Carry potential units from field 12 once per qualifying campaign. Select IDs using an existence test on the detail table. Require model and family to match **the same detail row**. Sum the parent rows for those IDs. Summing distinct numerical amounts also fails when different campaigns have equal sizes.

| Reconciliation | Expected result |
|---|---:|
| Campaign total | 23,834,704 |
| Sum after repeating units once per family | 25,119,594 |
| Duplicate contribution from the 28 two-family campaigns | 1,284,890 |
| Sum after repeating units on every detail row | 2,377,338,848 |

Keep cross-family filings separate for additive breakdowns. In an inclusive family view, disclose the overlap. Ford appears in 250 campaigns and Lincoln in 76. The intersection contains 60. The exclusive groups are 190 Ford only, 60 shared and 16 Lincoln only. Their sum returns 266.

Potential units describe the entire campaign. A model selection cannot assign those units to that model. Vehicles may recur across campaigns. The file lacks VIN-level records, fleet denominators and consistent repair completion counts. Some narratives give individual campaign outcomes, including 25V306000.

## 3. Rebuild the decisions from the source

Rank by potential units **within each receipt year**. Use a documented tie rule when the cut falls on equal values. Calculate with full precision and round only the display.

| Year | Filings | Potential units | Largest five | Remainder | Largest five share |
|---|---:|---:|---:|---:|---:|
| 2023 | 58 | 6,152,738 | 3,668,292 | 2,484,446 | 59.6% |
| 2024 | 62 | 4,767,190 | 3,467,013 | 1,300,177 | 72.7% |
| 2025 | 146 | 12,914,776 | 5,525,799 | 7,388,977 | 42.8% |

**Quality executive.** The 2024–25 increase was 8,147,586 units. The five largest contributed 2,058,786 and the remainder contributed 6,088,800. The latter accounts for `6,088,800 / 8,147,586 = 74.7%` of growth. Median campaign size fell from 4,478 to 4,301.5. Broad intake capacity deserves review alongside plans for the largest recalls.

**Operations.** In 2025, electrical systems led by count with 28 filings. Back-over prevention led by potential units with 5,013,505. Removing the largest campaign leaves 3,557,088 and preserves that lead. Inspect remedies before assigning resources. Campaigns 25V572000 and 25V695000 call for inspection and possible camera replacement. Campaign 25V315000 calls for a software update.

**Recall coordinator.** May led 2025 with 24 filings. October led with 2,369,511 potential units, of which 25V695000 contributed 1,448,655 or 61.1%. July had just five filings covering 1,936,293 units. Receipt dates support intake planning. Service demand needs work orders, parts use and staff hours. A proposed six-week test compares staffing plans and retains the change only if median intake time falls by at least 10% without increasing overdue work. This threshold is a proposal.

**Notice timing.** Subtract receipt date from field 13, the recorded owner notification date. Keep six blanks missing. The other 260 campaigns have a median interval of 42.5 days. The remedy for 25V695000 describes interim letters on 25 October 2025, while field 13 records 2 January 2026. A notice can have several phases. Avoid interpreting the interval as time to first contact or repair.

## 4. Separate phrase matching from case review

Search field 20, the defect summary, for the case-insensitive phrase “repaired incorrectly” with word boundaries and flexible whitespace. Search field 22, the corrective action, independently for the whole word “software”. Keep the field, rule, matching text and campaign ID available to reviewers.

The exact phrase occurs in 41 of 146 filings in 2025, nine in May. Those 41 account for 28.1% of filings and 192,573 potential units, or 1.49%. No 2023 or 2024 filing matches. Among remedies mentioning software the split is as follows.

| Year | Phrase absent | Phrase present | Total software mentions |
|---|---:|---:|---:|
| 2024 | 18 | 0 | 18 |
| 2025 | 19 | 39 | 58 |

Removing exact matches leaves 18 versus 19. This sensitivity check cannot establish what caused a repair problem. A proposed follow-up compares module versions, work orders and completion logs. For installation concerns, compare parts records with inspection results.

Read both narrative fields for alternative wording. Preserve uncertainty and record the reason for each additional flag. These six reviewed cases are disjoint from the exact matches.

| Campaign | Evidence field | Reason to review | Potential units |
|---|---|---|---:|
| 23V125000 | Defect | Possible incorrect installation of replacement inflators | 98,550 |
| 23V199000 | Defect | Earlier update omitted an intended feature | 674 |
| 23V306000 | Defect | Possible inflator installation error, expands and replaces 23V125000 | 231,942 |
| 23V802000 | Remedy | Incomplete or pending repairs grouped together, split unavailable | 18,527 |
| 24V805000 | Defect | Possible use of incorrect bolts after earlier work | 1,075 |
| 25V793000 | Defect | Incomplete software update, remedy omits the word “software” | 7,046 |

The six add 357,814 gross potential units. The broader review covers **47 filings and 550,387 potential units** across three years. In 2025 alone it covers **42 and 199,619**. Superseded campaigns can overlap. Treat these as leads for review. Keep all six in the phrase-absent group when reproducing the software comparison. Reassess the annotations on refresh.

**Check the references.** For the 2022 Maverick, six of seven electrical campaigns received in 2025 match the exact phrase. A separate battery-monitoring example illustrates why a link alone is insufficient.

| Filing | Received | Potential units | What the reference supports |
|---|---|---:|---|
| 24V267000 | 12 April 2024 | 456,565 | Earlier campaign covering more than one model |
| 24V590000 | 9 August 2024 | 757 | Names prior work under 24V267000 without stating an error |
| 25V127000 | 28 February 2025 | 2 | Explicitly reports incorrect work under 24V590000 |

Normalize short references such as `24V-590` to `24V590000`. Retain unresolved references as text. Only link to verified records. Confirm that opening a citation preserves the dashboard selection, returning restores the original filing and search, and closing the reader restores the same filters.

## 5. Reproduce the difficult filter and export cases

Use one selection rule for displayed totals, details and exports. Document chart-specific comparisons. Annual charts keep the years, monthly charts keep the months, the 36-month grid keeps both axes and the component selector retains alternatives. Selecting a month narrows the active totals and filings. Selecting it again clears that constraint.

**Concentration regression.** Select Ford Maverick and receipt year 2023. Three campaigns total 317,852 units. A request to exclude five must display three. Compute the common limit as the smaller of the requested number and the selected campaign count. In each comparison year exclude the smaller of this limit and that year’s eligible count.

| Check | Expected value |
|---|---|
| 2023 remainder | Zero after excluding all three |
| 2024 Maverick total | 1,133,016 across 11 campaigns |
| 2024 largest three | 456,565 + 273,701 + 242,669 |
| 2024 chart and downloaded CSV remainder | 160,081 |
| Known failure if the export silently removes five | 10,416 |

Exercise exclusion requests of five, zero, one and three. Verify the slider, comparison labels and CSV fields `selection_limit`, `largest_n` and `outside_n_units`. For all years combined, **Scale** sums three annual top fives, 12,661,104. **Concentration** ranks the pooled selection once, giving 7,151,046 for its largest five.

Additional regression checks cover distinct failure modes.

- Switch **Solo** on for 2025 electrical systems. Expect 900,252 units. Clearing it restores 1,187,573. Apply Solo to panels and exports. Choosing multiple families clears Solo.
- Search listed makes independently of narrative text. In 2025 expect 134 Ford and 51 Lincoln campaigns. Search detailed components for `wiring` and expect 25V398000. Check that the list CSV contains that filing and that the detail CSV includes its wiring row.
- From 25V094000 follow the reference to 23V848000. Its reader export must contain the cited record. Returning must restore the 2025 Maverick selection and search.
- In 2025 the phrase-absent filter returns 105 campaigns including 19 software remedies. The broad review returns 42 and the exact filter 41. Switch the exact filter to 2023 and verify a genuine empty state. A missing denominator has no percentage.

## 6. Run independent calculations and acceptance tests

### Portable check for two prepared tables

Run the [campaign checker](../scripts/verify_campaigns.py) from the skill or the generated Ford project. It needs Python 3.10+ and reads local files only. Start with the synthetic self-test. Supply your own authorised tables to check real results.

```sh
python scripts/verify_campaigns.py --self-test
python scripts/verify_campaigns.py curated
python scripts/verify_campaigns.py curated --model "Ford Maverick" --year 2023 --limit 5
python scripts/verify_campaigns.py curated --model "Ford Maverick" --year 2023 --limit 5 --stats review/Ford-stats.csv
```

In the chosen directory supply `campaigns.csv` with campaign, report_received (YYYY-MM-DD) and potential_units (nonnegative integer), and `vehicles.csv` with record, campaign, make, model, family and component. Optional vehicle_component_rows and component_families on each campaign are checked against the detail. Keep the original data unchanged. The script prints input hashes, selection, annual balances and the effects of summing repeated amounts.

For an export comparison, leave the campaign flag on **All campaigns** and download the annual analysis under the same settings. The optional switches `--family`, `--month` and `--solo` restrict the selection. Compare the annual CSV fields year, month_filter, model, family, type, campaigns, potential_units, largest_n, outside_n_units, selection_limit and single_family_only. Treat a nonzero exit as a failed test. Run a second time against a deliberately incorrect copy to prove the test catches a wrong value. This utility checks prepared tables and concentration. The separate raw, narrative, interaction and delivery checks below remain necessary.

### Independent application checks

Start with a second calculation from the archived TSV before inspecting dashboard outputs. Compare IDs, dates, source fields and population sums. Then build an independent expected selection from the prepared campaign and detail tables. In a separate runtime call the actual dashboard functions and CSV encoder. Compare sorted ID sets as well as totals. A matching sum can conceal a wrong member.

The Ford audit crossed 390 observed model and family scopes including unrestricted options, seven campaign filters, two family modes, four year choices and 13 month choices. This produced 283,920 combinations. Of these, 16,971 had records and 266,949 had none. The seven filters covered all, exact phrase, additional review, combined review, software, phrase absent and multiple families.

For each populated selection check eight groups. These cover at least five model years, multiple models, both makes, at least 100,000 units, at least three filings on a receipt date within the selection, recorded notice intervals above 60 days, both software and the exact phrase, and references to other recalls. Verify numerator and denominator IDs, counts, units and both shares. Exclude missing dates from both sides of the notice measure. The result was **135,768 group comparisons**. Separately parse 336 annual CSV rows from seven filters, two family modes, May or all months, four year choices and three output years.

The browser matrix used offline Chromium. Phone inputs and viewports were emulated. The 198 screen checks below count rendered states, including repeated journeys. They do not measure unique pages or physical-device performance.

| Test | Viewports in CSS pixels | Acceptance evidence |
|---|---|---|
| Reduced motion | 1440×900, 390×844, 320×568 | All four roles, 54 screen checks and 27 data checks per viewport |
| Motion enabled | 1300×780 | Full dashboard, 36 screen checks and 18 data checks |
| Filing and download regressions | 1366×800, 390×844, 320×568 | Nine checkpoints, all 266 filing IDs, units, narratives and in-scope citations, plus five download checks per viewport |
| Cover in both themes | 1672×941, 1366×768, 1536×640, 1024×768, 768×1024, 844×390, 390×844, 320×568 | 16 states. Verify theme response, visible controls and hit targets |
| Round trips in both themes | 1366×768 desktop, 390×844 touch | Rain moves, car changes position and apparent size, correct role opens, reverse returns to stable labels. Desktop also checks keyboard, hover and interrupted departure |

Reject layout overflow, invalid values, unexpected network calls and runtime errors. In each main journey download the PDF, campaign CSV and comparison CSV. In the regression suite parse the additional-case CSV, filtered list, vehicle detail, cited-record list and Maverick comparison. Compare file contents to the expected scope. Keep test results tied to input and HTML checksums.

## 7. Check the paper and release

1. Reconcile both editions to the same calculations. The five-page paper covers the growth decision, concentration, monthly workload, repair review and counting rules. Keep the 41 exact matches distinct from the 47 reviewed filings. Label all dates, gross populations and proposed thresholds.
2. Verify five bookmarks, four cover destinations and three source links on each page. Check glyphs, text bounds and overlaps. Render every page and inspect chart geometry, legends, timelines and footers. Compare extracted text and Markdown values. Match the downloaded and embedded PDFs byte for byte to the reviewed file.
3. Package only authorized material. Validate relative links, source hashes and archive integrity. Extract to a clean directory, rebuild the analysis, briefs and HTML, rerun the calculation audit and compare hashes for the data, HTML, PDF, Markdown and audit results. Hold a mismatched release and retain the last verified version.
4. Report the actual delivery scope. The Ford evidence supports an offline build and emulated journeys. The 13-second preview used 390 controlled frames at 1366×768. Its 30 frames per simulated second describe the recording. Measure live performance separately. A public deployment requires its own access, rights and hosted checks.

For another industry, replace the campaign key, detail grain, dates, overlapping groups and text rules. Preserve one known counterexample per high-risk calculation and repeat it through the chart, reader, export and paper. Record attempts and retests in the [acceptance worksheet](../assets/worksheets/acceptance.csv) and follow the [release checks](release.md).
