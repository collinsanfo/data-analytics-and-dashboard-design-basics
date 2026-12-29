# Reusable dashboard design

Use this approach by default for interactive case studies and redesigns. Follow any more specific user preference. Leave text-only work as text.

## Carry one visual language across every page

Use Material 3 shapes, tonal surfaces, elevation and press feedback. Pair them with SwiftUI-style segmented selection, compact pickers and clear motion between states. In a web project, use web controls and describe them accurately. Native SwiftUI belongs in an Apple app. When a host owns navigation, source inspection or editing, retain those features and use its supported theme settings.

- Start with one action and one result on each tab. Carry the leading entity, period, denominator and comparison into the detail. Give every tab a deliberate visual composition, including the last one. A hero alone does not complete a redesign.
- Choose one identity colour, one accent and quiet surfaces. Use mint or red with a sign, result letter or explicit status. Check the contrast on photographs in both themes. Use genuine, credited, rights-appropriate marks and transparent assets. Keep backgrounds quiet. Document portraits or imagery drawn from a different period. Avoid invented company marks, fake real-time indicators and decorative charts.
- Start with 24–28 px outer panels, 16–22 px inner surfaces and fully rounded buttons, selection chips and sliders. Use restrained shadows, 16–24 px spacing, and touch targets around 40–48 px. Let small chart marks keep precise geometry. Keep comparison keys visible and use compact rows for narrow results.
- Use an elegant legible sans with tabular figures and a restrained display face if the subject warrants it. Give one number priority. Place units, change and benchmark beside it. Move methods and long explanations into source details or the briefing.
- Keep labels, marks, icons, source actions, open menus and focus rings within view. Provide keyboard and touch equivalents. Use short motion for a change in state, honour reduced motion, and let the user start or stop playback.

## Appearance and stakeholder selection

Put a one-click sun and moon switch at the top right of every dashboard, including the stakeholder chooser and detail views. Use a single rounded track, distinct icons, a sliding highlight, visible keyboard focus and a generous touch target. Follow the device until the user chooses, then remember the choice locally when supported. Keep the current filters, selections, scroll position and Back history intact. Respect reduced motion.

Use the host's appearance API when available. For React dashboards with an editable theme palette, the example in assets/controls includes ModeToggle.jsx, mode-controller.js, mode-toggle.css and appearance-tokens.css. Keep the first three together. Integrate the last file into the app's supported theme palette, preserving the original theme picker and its contrast rules. Check actual text, chart and surface colours immediately after a click and after reloading. Check every tab, keyboard switching and the narrowest layout. Keep the header legible in both modes.

Use the same [full-page stakeholder entrance](role-entrance.md) on first open and on return. Give each card a clear role on the front and a short decision statement on a distinct reverse. Adapt the silhouette to the requested design. Keep charts and dashboard previews off the pieces. Include Full dashboard, a one-click return and a rounded role picker in every workspace.

## Choose a control

On phones apply the [mobile filter pattern](mobile.md#filters) first. Use one compact sliders button in the existing action group, with a badge for changed fields. Group the following controls inside its labelled sheet. Keep independent chart controls beside the chart heading. On desktop keep the existing control layout. The [React sheet](../assets/controls/FilterSheet.jsx) uses the same palette and controlled fields as the pickers below.

| Decision | Preferred treatment |
| --- | --- |
| Two to four short choices | One sliding segmented control with a single selected position |
| Longer categories | Rounded labelled trigger, chevron and raised menu. Show a check on the selected row |
| Entity list | Searchable menu with real logos or codes, city or entity names, full keyboard access and a recoverable empty state |
| Calendar months | Full period option above a 3-column month grid |
| Scenario | Pill or slider with units, presets, baseline, recomputed outcome and one clear reset |
| Drill-down | Select a point, ranked item or result. Retain the filter context and provide a way back |

Design the open state as carefully as the closed trigger. Match tone, type, icons, radii and contrast. Keep selection distinct from hover and keyboard focus. Measure the active button and open directly beneath it with a small gap. Anchor the reveal to the button’s centre even when clamping the panel horizontally. Grow the panel smoothly from its top edge, then reverse on close. For reduced motion show the final state immediately.

Use an overlay outside the card layout. Cap its height to the remaining safe viewport and scroll the options inside. Reposition on scroll, rotation and resize. When there is too little space below for a usable option, bring the trigger into view or use the compact filter sheet. Support search clearing, Enter, arrows, Escape and tap-away. Restore focus on dismissal. Respect system accessibility and platform-native presentation on native platforms.

## Reuse the working controls

The optional React example prioritises a usable menu near the viewport edge. Its fallback can open upward when less than 120 px remains. Dismissal is immediate. For a strict below-button interaction, scroll the trigger into view or use the compact sheet, retain the overlay through the exit animation, then restore focus. Verify both transitions on the target device.

Use the [floating info button](mobile.md#explanations-without-layout-changes) for secondary explanations. Keep the button in an existing label or heading row and the panel outside the layout.

For a compatible React web dashboard, copy the complete [controls folder](../assets/controls/) into its editable source. It ships without company records, logos or project paths. The implementation uses React hooks, CSS, the browser popover API, the @material/web ripple and elevation modules, the Material 3 shape scale and a subset of rounded Material Symbols. Keep the included licence notices available in the credits. Use a React build that supports JSX, CSS and JSON imports. Resolve react, react-dom and @material/web from the host project. Load one copy of the Material component definitions per page. If the host already supplies them, use that existing registration. In other tools, reproduce the behaviour with the host's supported controls.

~~~jsx
import {Choice, Switch, Icon} from './controls/Controls.jsx'

<Switch label="Scope" opts={['All', 'Retail', 'Wholesale']} value={scope} on={setScope}/>
<Choice label="Branch" icon="storefront" value={branch} on={setBranch}
  opts={branches.map(b => [b.id, b.name])} searchable searchLabel="Search branches"/>
~~~

Use stable, distinct keys. Options accept strings or [key, label] pairs. For an entity with a verified mark, pass a leading function that takes the key and a boolean indicating the closed trigger and returns a small decorative image. Pass tone="night" on dark imagery. The calendar variant expects an aggregate option first, then 12 months. A reset should restore the original scope. Keep zero, missing and filtered-out states distinct.

Set the CSS properties --sa-primary, --sa-ink, --sa-fill, --sa-selected, --sa-track and --sa-font on your own wrapper or via supported theme tokens. Adapt the role colours for the brand and test high contrast. Use the existing host source bindings for all data. The controls own transient menu state only. The parent owns selected values and analytical recomputation.

## Responsive results

When a table needs more space than its panel offers, retain the identity, current measure and a second value that explains scale. Offer a rounded sort picker, direction, row details and pagination. Keep the same data and state in both layouts. Mark the selected row and sorted column with more than colour. Fit the panel even when a wide screen contains a narrow column.

For React, copy [ResultsTable.jsx](../assets/controls/ResultsTable.jsx) and [results-table.css](../assets/controls/results-table.css) with the controls. Define columns against raw fields and format only for display. Keep the first field as identity. Store the table state in the parent that survives the round trip. Reset the page and expanded ID when replacing the population.

~~~jsx
import React, {useState} from 'react'
import {ResultsTable} from './controls/ResultsTable.jsx'

const mw = v => v.toLocaleString('en-GB') + ' MW'
const columns = [
  {key:'interval', label:'Interval'},
  {key:'rise', label:'Change', format:mw},
  {key:'before', label:'Previous', format:mw},
  {key:'after', label:'Demand', format:mw}
]
export function DemandReview({rows, selectedId, openInterval, detail}) {
  const [view, setView] = useState({sort:'rise', asc:false, page:0, expanded:null})
  if (detail) return detail
  return <ResultsTable label="Demand changes" rows={rows} columns={columns}
    rowKey={row => row.id} metric="rise" sample="before" selected={selectedId}
    onOpen={openInterval} pageSize={8} state={view} onChange={setView} />
}
~~~

Choose an ID stable under sorting, such as settlement date plus numeric period. Test a genuine zero beside an unknown, a long label, a second-page selection, an empty filter and a resize while a row is open. If a business rank matters, supply it as a separate field calculated on the correct eligible population.

## Translate the approach

| Sector | Focal view | Linked interaction |
| --- | --- | --- |
| Sport | Club, true rank and season pace | Opponent badges, game selection and a match timeline |
| Aviation | Network punctuality and hub | Airport codes, period playback and matching routes |
| Retail | Margin change by store | Branch picker, category comparison and a product drill-down |
| Healthcare | Aggregate waiting times | Service and period pickers with small-cell suppression where needed |
| Energy | Demand level and change | Month selector, time-of-day profile and adjacent interval readings |
| Finance | Variance to plan | Business unit picker and an explicitly labelled scenario |

Use the same method for other industries. Choose the most revealing visual for the measurement and the decision. Retain the existing project data, corrections, assumptions, rankings and working links.

## Acceptance

Inventory every tab and control. Test every distinct picker in the actual delivered copy. Check narrow phone, embedded panel and desktop layouts in light and dark. Open the longest option, search by code and name, clear a zero-result search, move with arrows, select, dismiss, reset and follow a drill-down and back. Check selected values, independent headline totals, focal rank and scenario boundaries. Inspect screenshots of each page and representative open menus. Keep a portable, tested copy when requested. Preserve data attribution and distinguish private delivery from publication.
