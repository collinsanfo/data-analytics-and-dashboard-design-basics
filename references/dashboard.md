# Dashboard design and acceptance

Follow [Plain-language findings](explain-results.md). Keep management questions in the planning brief. Present descriptive labels, short findings and worked examples on the dashboard.

For multiple decision levels, map [stakeholder views](stakeholder-views.md) before choosing the layout. Use one entrance. For the stadium, flight or turbine use the [interactive role chooser](role-entrance.md). For an immersive or tactile design put the [direct role actions](tactile-interactions.md#wire-the-journey) on the working scene itself.

Start from the user’s first decision. Sketch the question each view answers and the interaction that reveals its evidence. Use the fewest views that do the job. A strong pattern for a large project is overview, peer comparison, trend, segment diagnosis, record explorer and scenario. Name the views in stakeholder language. Skip views without supporting evidence.

## First glance at the full dashboard

Start with the handful of measures that explain the decision. Build one visual sentence. In [Ryman](template-ryman.md) revenue less expenses gives operating income, and income divided by revenue gives margin. Show scope, reporting period and a like-for-like comparison beside the amounts. Bind the figures to unrounded source values. State percentage points separately from relative changes. Leave unsupported baselines blank and explain the gap in the detail.

A switch can replace the group figures with operating measures for a named location. Keep a fixed annual portfolio clearly labelled when a property quarter changes. Only pool percentages from their compatible numerators and denominators. An unweighted average answers a different question. Let a tap or keyboard activation open the figure’s history, including units, precise values and the selected period. Keep the report stationary and restore focus on dismissal.

Place the diagnostic view immediately below. A property image, product or instrument earns its space when it identifies a selection and helps the reader move between records. Bind it to the chart, controls and detailed evidence. Avoid repeating the headline block lower down. Retain the comparative history there if it answers a distinct question.

## Linked comparisons

The [Ford example](template-ford.md) links a concentration control, a two-year comparison and a downloaded file. Calculate the effective limit once from the active selection. When a scope narrows to three items, every comparison using the displayed limit of three must honour it. Preserve the active period when viewing a record from another year. Run the [regression cases](ford-verification.md) against both the visible controls and the downloaded rows.

When a reader has to choose between two priorities, put the evidence in the same frame. Give one visual the most space, with two or three quieter comparisons on a shared selection. Place independent controls inside the chart they affect. Leave the key numbers, units, denominators, missing groups and material qualifications visible. Avoid four equally loud headline figures or one page per chart.

1. Write one decision and its strongest counterexample for each role. Choose a different starting comparison, order and level of detail for each. Let a full view combine the useful analyses. Preserve a clear route to exact supporting records and exports.
2. Organise depth by task. In [Cleveland Clinic](template-cleveland.md), Overview shows the priorities, Analysis tests them, Comparisons explains the benchmark and Hospitals exposes the public records. Jump links scroll to real sections. Pair charts on wide screens and stack them in reading order on phones. A sticky header must leave the target title visible.
3. Keep the global selection in one state object. List where each control applies and the fields to clear when it changes. Make a cell in a sensitivity grid set both its row and column. Changing a scenario must leave observed charts and raw record downloads intact. Preserve compatible filters on a role change. Return to the entrance in a single Back action.
4. Test shared state from several directions. Start from a saved link, switch a role, select a chart row, change a benchmark, test a local control, export, reset and return. Recalculate both the changing figures and a deliberately fixed one. Check the print edition against a labelled reference selection.

## Default design across industries

Use [Material 3 shapes and SwiftUI-style controls](rounded-controls.md) for all tabs. Use the included working controls where appropriate, preserve the host's evidence and export features, and keep the visual identity specific to the case. Carry revisions into the entire dashboard and its saved copies. Check open dropdowns and every secondary page. Apply the [phone layouts and embedded viewer checks](mobile.md) across the entire journey, including case studies when present.

## Give the headline room

- Show the focal entity, period and comparator at a glance. Lead with the change, baseline and unit. Use an aligned comparison or a trend to show where it happened. Keep the report, method notes and data dictionary within reach.
- Use concise labels, generous spacing, a legible type family with distinct weights, aligned tabular numbers and a restrained accent. Reserve colour for meaning. Label differences directly. Remove instructions the interface can convey. Use a [small floating info control](mobile.md#explanations-without-layout-changes) for secondary explanations. Never expand a card or shift a chart to show text. Use adequate contrast, visible focus, meaningful labels and a non-colour signal for status.
- Choose authentic domain assets when they aid recognition. Use verified, permitted sources. Preserve true transparency for cutouts, inspect edges on light and dark surfaces and credit the source. Never present an imitation as an official asset. Keep backgrounds quiet. Use spatial diagrams only for information with a geographic or positional basis.
- Finance, schools and hospitals need their own vocabulary and visual language. Reuse the decision structure across industries.

## Review every page

When the user loves the opening screen and requests changes elsewhere, protect the approved scene, assets, controls, motion and return behaviour. Scope styles and changes to the interiors. Save the original entrance at the same viewport, theme, zoom and settled animation state before editing. Compare it again after export with fonts and images loaded. Inspect movement separately, including re-entry. Only claim an exact match for the states actually compared.

Inventory each role, analytical page and drill-down. For each, identify the question, primary visual, comparison and next action. Give subsidiary views the same typography, spacing, rounded controls, open-menu finish and care as the first screen. Use the brand to orient the reader. A repeated banner can spend space needed for evidence. Replace repeated headline numbers or explanatory cards with a useful comparison, labelled trend or next step. Keep summaries concise and detail one selection away.

| Page purpose | What the reader should see or do |
| --- | --- |
| Executive decision | See the actual, proposed goal, gap in real units and how much the proposed action could cover. If the best plausible case falls short, put the residual beside the proposal. |
| Management review | Rank contributions with volumes and trends, open a specific period and take the same shortlist into a scenario. Flag close rankings that could reverse under source rounding. |
| Specialist review | Choose a case, see evidence for the selected period, compare equivalent cases and return to the same place. Keep IDs, denominators, missing periods and source precision visible. |
| Comparison or trend | Label the population and exclusions. Put the sample behind each rate within reach. Use fixed cohorts for like-for-like questions and identify changes in coverage. |
| Priorities and simulation | Use one selection across the two views. Update counts, savings, limits and remaining gap together. Label a fixed annual model when arriving from a monthly view. Test empty, reset and changed selections. |

## Carry a decision between pages

Pass stable IDs, period, metric, threshold and cohort explicitly to the destination. Keep the originating view's filters, sort, page, expanded row, focus and position for its return action. Restore defaults only on a fresh start or explicit reset. If a selection is ineligible, explain why and offer a way to adjust scope. Never silently substitute the first result.

Before delivery, try a non-default example where a wrong result would still look plausible. Compare the exact destination values and labels against source records. Exercise both the forward link and the named return on desktop and phone. Repeat in the delivered file.

In the British Airways case, selecting **On time** on the Board must open that same metric in Airlines. Opening **JFK in July** must retain JFK and show 180 on time out of 248 scheduled departures. The annual rate uses 2,335 out of 2,860 scheduled departures, while mean delay uses 2,824 matched departures. Removing Edinburgh from the five-route pilot at a 20% reduction changes estimated hours saved from 564 to 435. These are checks on that snapshot. Choose equivalent tests from each project's own data.

## Make the next action obvious

- Keep the active scope readable in context. On phones use the [sliders icon and bottom sheet](mobile.md#filters) for controls, Reset and eligible counts. On wide screens show the choices, reset and eligible count together. Recompute linked measures and denominators together. Document any intentionally fixed reference. Provide a useful empty state.
- Let a selection lead to supporting rows, then let the user return with context intact. Make the same information reachable by keyboard, mouse and touch. Provide accessible text or tables for essential chart values.
- Keep the focal entity on the first page of a comparison. Prefer a page size that includes its actual rank. If sorting or filters move it off screen, show a labelled reference row with its true rank outside the normal page count. Avoid duplicates. Explain when it is outside the filtered population. Sorting a column must preserve the rank definition.
- Label simulations explicitly. Show the baseline, changed assumptions, effect and reset together. Recompute peer outcomes and tie rules. Keep assumptions visible when switching views or exporting.

## Verify the delivered result

1. Recalculate a headline, a filtered slice, a boundary case and any displayed peer rank independently. Compare the numbers to the report and export, allowing only declared rounding. Verify zero, missing and tiny samples.
2. Open the delivered file in its intended environment. Exercise every view, filter, sort, page, drill-down, return, reset and export that exists. Look for wrong totals, clipped labels, stale state, overlapping controls and broken assets.
3. Inspect desktop and [test the mobile experience](mobile.md#test-the-delivered-experience) with long labels and keyboard navigation. If offline delivery was promised, retest with networking disabled. For shared links, verify saved state without exposing restricted data.
4. Address feedback specifically. For excess text, move context to the brief. For weak hierarchy, revise type and spacing. For confusing interactions, simplify the path from question to evidence. Repeat the affected checks after every revision.

## Tables and stakeholder navigation

- When the table's container gets narrow, use [compact rows](rounded-controls.md#responsive-results) showing identity, the chosen measure with units, and sample or context. Keep sorting, paging and all fields reachable without hidden horizontal scrolling. For a matrix, split labelled periods into panels or allow period selection. Preserve the active period and comparison scale.

- Keep core totals visible on load. Use one clear comparison table with units, aligned numbers, quiet dividers, rounded selection highlights and concise column headings. Use genuine identifiers such as crests where appropriate. Carry the same visual treatment to secondary tables, benchmarks, season totals and drill-downs. Use an accent on the focal row or selected period and keep the sign or label alongside colour.
- Keep the main screen simple. Give executives optional comparisons and trends. Give analysts a way to see a record in context, search and compare related cases. Put a few primary pages in reach and secondary pages under one clear More control. Let each audience see additional evidence without giving up the compact default.
- Put a stakeholder switch and a direct route to the audience menu on every page. For local workbooks use replace-only view state for repeated tab, filter and role changes. Give detailed views a named return action that restores selection, filters and position. Never trap browser Back or intercept it globally. Preserve shareable links with the platform’s supported state.
- Test the actual path from the audience menu through multiple roles, tabs, filter changes and records. Watch the entry motion in the delivered file. A blank frame, second page load or premature dashboard flash means the journey still needs work. Verify that one browser Back returns to the menu, that each file opens independently, and that Back from a record preserves the source selection. Check narrow screens, keyboard operation and empty results. Keep sensitive data isolated where access rules differ.
