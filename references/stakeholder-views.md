# Designing for different stakeholders

Follow [Plain-language findings](explain-results.md). Keep management questions in the planning brief. Present descriptive labels, short findings and worked examples on the dashboard.

Start with the decision and the authority to act. A job title is a clue. Validate what the person can change, which data they may see, and how soon they need to act. For a mock case, label the proposed roles, targets, timing and escalation path as assumptions. Do not invent interviews or describe a proposal as corporate policy.

## Requirements to capture before design

For each audience, write a short requirement that a stakeholder can judge.

> As [role], I need to decide [action] by [time]. Show [measure, unit and denominator] against [baseline or target] for [population and period]. When [trigger], I will [action] and send [specific evidence] to [role]. I can verify the view using [named example and expected result].

Record the source, coverage, refresh lag, row grain, exclusions, access level, export rights, success criterion and risk of misinterpretation. Distinguish an operating cadence from the available history. Design summaries around decisions people can actually make from the data.

| Reader | First question | Default view | Interaction | Hand-off |
| --- | --- | --- | --- | --- |
| Executive sponsor, board or owner | Are we on track and what requires a decision? | One screen with two to four outcomes, the target gap, a short trend, a material driver and one recommendation | Period or business unit, plus optional supporting evidence | Name the accountable manager, the intervention to evaluate and next check |
| Department head or team manager | Where is the gap concentrated, and what should we do about it? | Segment contributions, changes in eligible volume and rate, peer baseline, proposed thresholds and a short action plan | Compare segments, try a reversible scenario, then open the affected cases | Assign a review to a named function with a trigger, time window and monitoring measure |
| Frontline or operational specialist | What needs attention now and what evidence should I inspect? | Prioritised exceptions, counts, denominators, record ID, stage, timestamp, status and detail for the selected record, where available | Search, filter, sort, reset, inspect a record and export the permitted selection | Return verified evidence or an unresolved exception with its identifier and reason |

Use the same glossary and reconciled facts across all three. Give each audience its own entry point, default scope, navigation, density and useful action. If separate dashboards are requested, deliver independently openable versions with stable identities. On the [card entrance](role-entrance.md) or directly on the [tactile scene](tactile-interactions.md), include the full dashboard as the fourth choice. Preserve every existing analysis there. Where separate files have different permissions, provide only the destinations each reader may access. A shared role selector is a convenience, never an access control. Minimise the data shipped with each version. Enforce privacy through the actual data boundary and permissions, including exports, source previews and hidden payloads.

## Prove the handoff

1. Choose one decision and follow it from total to segment to individual record. Recompute the figures independently. Show numerator, denominator and cut-off where the conclusion can change.
2. Use compatible definitions, date boundaries and filters. Label overlapping flags and avoid summing them. Distinguish a year-on-year change from points foregone in individual cases. Keep simulated results visibly separate from observed data.
3. Give managers a fixed comparator alongside a scenario that recomputes other affected outcomes where needed. State which inputs are held fixed and whether a target is proposed, approved or merely a reference.
4. Let specialists choose a case, inspect evidence, open a detail page and return to the same selection when feasible. Explicitly mark a manual check if the timestamp, location, cause or owner is missing. Never create an operational status the source cannot support.
5. Apply the rounded controls and [mobile layouts and filters](mobile.md) to every role and the full dashboard. Test independent launches, keyboard navigation, narrow and wide layouts, empty filters, reset, links and exports. Check first-screen readability from the intended viewing distance. Record at least one acceptance check per audience.

## Applying the pattern in other industries

| Sector | Leadership outcome | Manager decision | Specialist evidence |
| --- | --- | --- | --- |
| Football | Gap to fourth | Prioritise home lead conversion | Match ID, score changes and minute to inspect |
| Aviation | Punctuality gap to comparable carriers | Prioritise routes for investigation by frequency and delay burden | Airport, route and month, with eligible departures and delay bands when supported |
| Electricity planning | Decide which historic conditions to include in a review | Compare the fastest increases with periods of highest demand | Inspect the preceding and current half-hour, demand in MW, settlement date and period, including clock changes |
| Retail | Margin change | Rebalance category markdowns | Item, order, stock or return exception |
| Healthcare operations | Waiting-time target | Allocate clinic capacity | Permitted, de-identified scheduling event |
| Manufacturing | First-pass yield | Choose line and shift to investigate | Defect record, batch and process step |
| Logistics | On-time delivery | Change capacity by lane | Shipment scan and missed milestone |

Adapt to source grain. If an aviation dataset is monthly by airport, the most detailed honest record is a month and airport. For each project document the missing data needed for a deeper operational decision.

## Football acceptance example

For Chelsea in 2025/26, the board sees 52 points and a 13-point gap to fourth. The manager sees seven wins from 14 home leads, compared with 12 from 15 in 2024/25. The analyst filters to the seven home matches where Chelsea dropped points after leading, then inspects one goal sequence. Those seven matches cost 17 points relative to winning them all. The home points decline was 15 year on year. Both comparisons are valid and answer different questions.
