---
name: data-analytics-and-dashboard-design-basics
description: "Plan, perform, validate and communicate professional data analysis. Use when someone needs stakeholder requirements, data sourcing or cleaning, KPI definitions, exploratory or diagnostic analysis, experiments, forecasting, a dashboard design or audit, a decision paper or a reproducible handover. Offers thirteen selectable studies, two Cleveland Clinic variants, Ford’s campaign audit, Ryman’s resort and KPI checks, reusable worksheets and synthetic practice data. Supports a single requested stage or the complete seven-stage workflow."
---

# Data Analytics and Dashboard Design Basics

Start with the decision. End with a tested result someone can act on, challenge and reproduce. Match the requested scope. Use the user's data and working toolchain where possible. Keep assumptions, observed evidence and proposed actions distinct.

## Choose a route

- **List options first.** Give the [thirteen study templates](TEMPLATES.md) with one sentence on the decision each supports. For a visual choice offer [the offline gallery](gallery.html). For industries instead, use the [industry menu](references/industries.md). Stop at the requested choice.
- **Concept review before a build.** When asked for options, present the requested number as distinct visual directions with one entrance and one decision view per image. Differentiate the subject, camera, composition, material, typography, chart and interaction. Check every printed figure against the source. Identify illustrative marks. Explain where each moving object comes from, what it responds to, how the view opens and how to return. Stop for the choice when requested. A concept is not an implemented template.
- **A named design.** Read its linked recipe below. Adapt the visual mechanism to the new subject. Preserve an approved entrance or interior when a revision only concerns the other part.
- **A new case.** If the user delegates the choice, select the closest analytical structure and state why. For a weak fit design a fresh visual around a useful measure. Keep the same evidence and accessibility requirements. Do not put branded imagery into an unrelated project.
- **A numbered stage.** Deliver the requested stage and its evidence. For “Group 1 in text”, stop after the written brief. For later stages inspect existing work and repair missing dependencies. Never invent stakeholder approval.
- **A completed dashboard or analysis.** Carry out the in-scope stages. Return the working files and an accurate account of what was tested. Preserve originals. Ask only about an unresolved choice that materially changes the work.
- **An audit.** Trace one published figure back to individual records and one decision forward to the proposed action. Inspect other material claims and high-risk edge cases. Report severity, evidence, effect, fix and retest result. For source-to-delivery testing use the [Ford verification walkthrough](references/ford-verification.md), including a filter that silently changes a comparison and a cross-year citation that can lose the reader’s place.
- **Practice.** Run the [returns case](examples/returns/README.md) to see how a 14-day window reverses a 30-day result. Keep its illustrative figures separate from real findings.

For a new working directory, optionally run `python scripts/start_project.py PROJECT --template vault` from the skill folder. Replace PROJECT with a new path and vault with the chosen key. Keep project files outside the installed skill. The command creates editable planning and evidence files with no downloads.

## Pick a template by decision

| Key | Template | Best use |
| --- | --- | --- |
| `chelsea` | [Chelsea](references/template-chelsea.md) | Trace a performance gap through overlapping events and a ranking. |
| `airline` | [British Airways](references/template-airline.md) | Compare services fairly on a shared network. |
| `grid` | [NESO](references/template-grid.md) | Find peaks, fast changes and exceptions missed by an inspection window. |
| `terminal` | [ADM](references/template-terminal.md) | Explain an inventory balance and compare its components. |
| `campus` | [Stony Brook](references/template-campus.md) | Allocate resources across departments and protect important exceptions. |
| `checkout` | [Google Merchandise Store](references/template-checkout.md) | Separate volume, conversion and event-order effects. |
| `united` | [Manchester United](references/template-united.md) | Compare cost definitions, revised statements and affordability scenarios. |
| `london` | [Airbnb London](references/template-london.md) | Compare distributions, missing prices and local budget coverage. |
| `walmart` | [Walmart](references/template-walmart.md) | Test seasonal stock rules against future outcomes available for backtesting. |
| `vault` | [JPMorgan Chase](references/template-vault.md) | Reconcile two classifications of one balance and explain share changes. |
| `cleveland` | [Cleveland Clinic](references/template-cleveland.md) | Compare workload, adjusted outcomes and peer sensitivity. Pick Breathing Mesh or Peer Lens. |
| `ford` | [Ford · After Dark](references/template-ford.md) | Compare filing workload and whole-campaign exposure, trace overlapping vehicles and components, and audit classification against source text. |
| `ryman` | [Ryman · Poolside to Banquet](references/template-ryman.md) | Explain why revenue and income diverged across properties, isolate one-time credits and inspect comparable quarters. |

The [compact instrument](references/tactile-interactions.md#adapt-the-compact-instrument) is a generic starting component. Count the thirteen study designs once each across alternate covers, mobile layouts, stakeholder views and revisions. The gallery uses synthetic examples. Figures in the written recipes illustrate historical snapshots. Recompute for the actual source and period. Component filenames in recipes suggest a way to organise a build.

## 1. Establish the stakeholder decision

Read [management questions](references/management-questions.md) and [stakeholder views](references/stakeholder-views.md). Use [the decision worksheet](assets/decision-brief.csv). Assign the following for each distinct decision.

1. Name the accountable role, cadence, deadline and choices available, including keeping the current approach. Identify the cost of a false alarm and of missing a problem.
2. Define the population, entity, observation unit, outcome, baseline, comparison period and minimum practically important difference. State what each stakeholder may see.
3. Translate the main question into testable alternatives. For a decline consider total demand, composition, availability, definition changes and substitution. Specify the evidence that would distinguish each and what would reverse the proposed response.
4. Identify missing evidence, who could supply it, constraints and possible harm. Mark approval, interview statements, thresholds and budgets as proposed unless confirmed.
5. Produce a concise brief and acceptance conditions. A reader should be able to name the decision and the result that could change it. Carry the decision ID into the metric definition, test, dashboard, paper and review.

## 2. Acquire and understand the evidence

Read [data engineering](references/data-engineering.md). Inspect supplied data before seeking more. Prefer the most direct authoritative source for the defined population. The optional [source catalogue](references/sources.csv) provides historical discovery leads. Verify current ownership, version, terms, coverage, fields and allowed use. Codes 1A–10E select industry examples, C1–C10 select organisation examples and G2 identifies another Google sample. Template keys are independent.

- Record retrieval time, query, revision, checksum, unit, expected refresh and source owner in the [source register](assets/worksheets/source-register.csv). Keep immutable inputs separate from transformations. Reconcile samples, totals and collection dates before joining.
- Minimise data collection. Restrict personal and commercially sensitive rows. Inspect workbooks, file metadata, hidden sheets, exported tooltips and cached results before sharing. Access to a record does not grant redistribution rights.
- Specify the grain, keys, types, allowed values and missing codes in the [dictionary](assets/worksheets/data-dictionary.csv). Complete the [metric contract](assets/worksheets/metric-contract.csv) including numerator, denominator, time zone, currency, exclusions and uncertainty. Distinguish stocks, flows and distinct entities.
- Where direct measurement is unavailable, state the gap. Offer a defensible proxy with its limitations or omit the measure. Preserve the answerable portion of the study.

**Exit check.** Another analyst can identify what each source covers, what it omits and whether it is fit for this decision.

## 3. Clean, model and reconcile

Profile raw rows, keys, duplicates, outliers, missingness by segment and date, encoding, categories and time coverage. Standardise deterministic formatting before adjudicating conflicts. Preserve the original value alongside corrections. Test uniqueness, valid ranges, referential integrity, reporting windows and the expected join cardinality.

- Define deterministic tie-breaking for revisions and duplicate events. Preserve exclusions separately with stable IDs and reasons. Refuse silent row multiplication. Pre-aggregate one-to-many sources at compatible grain or use separate facts.
- Reconcile raw, accepted, excluded and quarantined counts as well as amounts. Test at least one group, both boundaries and the largest change against an independent calculation. Review missing periods, daylight-saving boundaries, fiscal cutoffs and denominator zero.
- Record severity, action, owner and unresolved impact in the [quality log](assets/worksheets/quality-log.csv) and [reconciliation](assets/worksheets/reconciliation.csv). Remove unsupported outputs if a failure could reverse the decision. Retain valid comparisons with explicit limits.

**Exit check.** Regenerating the same snapshot yields the same keys and control totals. Each material discrepancy is resolved, bounded or blocks its affected claim.

## 4. Locate and quantify the change

Apply [analysis methods](references/analysis-methods.md). Start with a pooled figure plus its exposure. Show baseline, current, absolute difference, relative difference when defined, and percentage points for rate changes. Check distributions, quantiles, concentrations, outliers, sample composition, missing periods and the sign of change within groups.

Decompose only disjoint contributions that reconcile. Treat overlapping dimensions as independent perspectives. Compare fixed cohorts to changing populations. Check whether a headline improvement masks declines among stable groups. Work from aggregate to group to individual evidence and back. Keep sensitive records outside public artifacts.

**Exit check.** Provide a ranked set of findings with size, uncertainty, sample, source and counterexample. One figure must reconcile independently from the displayed components.

## 5. Challenge explanations and test decisions

Use [decision testing](references/decision-testing.md). Choose methods suited to the decision, sampling design and time order. Establish the counterfactual before making a causal claim. Separate arithmetic contributions, observed associations, documented causes and unresolved hypotheses.

- Test alternative cutoffs, missing-value assumptions, changing eligibility, outliers and comparator choice. Report the conditions under which the ranking or recommendation changes.
- For predictions, use information available at each prediction date, a meaningful simple baseline, successive time holdouts and a loss measure tied to the cost of mistakes. Show error and interval coverage where supported.
- For a what-if, identify controllable levers, ranges, invariants, units and dependencies. Keep observations and hypothetical results visually distinct. Test endpoints, baseline, reset, invalid combinations and interactions. Avoid assigning probabilities without a model.
- For an intervention, specify assignment, primary outcome, practical threshold, guardrails, observation window and stopping rule. Describe residual uncertainty if randomisation is infeasible.

**Exit check.** Record the best competing explanation and the smallest useful next test. See [two worked decisions](references/worked-decisions.md) and [Chelsea’s overlapping evidence](references/chelsea-example.md).

## 6. Build and verify the experience

Read [dashboard design](references/dashboard.md), [chart selection](references/visual-analysis.md) and [plain-language findings](references/explain-results.md). Choose a chart for the comparison before designing its surroundings. When several measures could lead to different decisions, show them together as [linked comparisons](references/dashboard.md#linked-comparisons). Put one comparison in focus and offer a distinct set of supporting views for each role. See [ten worked chart choices](references/template-cleveland.md#ten-analyses) for a single-period study.

- Give leadership a comparison and material consequences, managers a diagnosis and options, specialists an exception list and calculation evidence. Open the full dashboard with a small set of primary KPIs and comparable changes above the first diagnostic view. Show scope and time period. Keep deeper tools within reach. See [Ryman](references/template-ryman.md) for a portfolio-to-property switch, historical detail and checks in both orientations. Keep questions in the brief. Use descriptive labels and short findings on screen. Put secondary explanations in anchored notes that do not resize the layout.
- Use [role entrances](references/role-entrance.md), [rounded controls](references/rounded-controls.md) and [tactile motion](references/tactile-interactions.md) selectively. Hero selections open the appropriate role directly. A role switch carries compatible filters forward. Back returns in one step. Keep an appearance toggle at the top right. Anchor menus beneath their trigger. Avoid decorative arrows, repeated navigation and unsupported controls.
- Apply [mobile guidance](references/mobile.md). Put one filter icon beside existing actions. Support tap, keyboard, touch rotation, reduced motion and both themes. Make each measure work without colour, sound, hover or motion. Keep the exit away from camera cutouts.
- Connect the selection, numbers, labels, info notes, detail and export to a common data slice. Scope every filter. Label intentional fixed comparisons. Test actual rendered states at desktop and phone sizes, including zero, missing, empty and extreme values.
- Prepare the [decision paper](references/decision-papers.md) when a report is in scope. Lead with the finding, then evidence, alternatives, constraints, recommendation and how it will be assessed. [Refresh linked briefs](references/decision-papers.md#refresh-a-published-analysis) after material changes. Recheck causes against competing explanations and rebuild each embedded PDF, text edition and delivery package. Render, inspect and compare every page with the analysis.

**Exit check.** A reviewer can locate the action, explain its denominator, change a selection, verify a record, reset and return without losing context. Record the evidence in the [acceptance plan](assets/worksheets/acceptance.csv).

### Verify the delivered analysis

Recompute from a frozen source by a separate path. Validate each join at its proper grain. For text indicators preserve exact wording alongside independently reviewed cases and counterexamples. Test shared selections across the heading, chart, comparison, detail and downloaded bytes. Check small groups where the requested exclusion exceeds the visible population. Follow a reference outside the selection and back. Save the original failure, expected answer and successful regression. The [Ford example](references/ford-verification.md) separates calculation checks from screen, export, PDF and clean rebuild evidence. Adapt the controls and test counts to the new study.

## 7. Recommend, deliver and follow up

Follow [release and monitoring](references/release.md). Give the decision owner a brief recommendation with the status of the evidence, options, costs, risks, accountable role, proposed target, review date and reversal condition. Keep a [decision record](assets/worksheets/decision-log.csv). State what remains unknown and which observation would resolve it.

Deliver the authorised dashboard, PDF or text brief, permitted data, transformation code, metric definitions, validation results, limitations, run instructions and refresh plan. Verify a clean rebuild, audit exported files, test offline or hosted access in the actual delivery format and document recovery. For a requested website case use [portfolio delivery](references/portfolio.md). Share or publish only within the requested audience and scope.

**Exit check.** Report which artifacts were built, where they can be opened, which tests passed, any limitations and the next review. Distinguish a local preview from a verified deployment. Never present an intended result as a completed one.
