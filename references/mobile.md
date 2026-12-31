# Mobile dashboards and embedded case studies

Follow [Plain-language findings](explain-results.md). Keep management questions in the planning brief. Present descriptive labels, short findings and worked examples on the dashboard.

Use these defaults for the chooser, every stakeholder workspace, the full dashboard and any case study that embeds them. Preserve the desktop experience and the project's existing calculations. Size the layout to the space the dashboard actually gets after the host’s controls and safe areas. A phone in landscape can be wider than a small tablet and only 250 px tall.

## Check the first comparison

A short KPI row can become a two-by-two group on a narrow phone. Test the longest location name, negative changes, the first year without a baseline, landscape at 568 × 320 and a narrow portrait at 320 × 568. Use the actual frame height and loaded fonts. Confirm the whole group remains tappable. If a history note will clip, place it on the free side of the selected measure, limit its height and preserve an accessible dismissal.

After the user has scrolled to a low grid row, measure the current photo position before a swipe test. Alternate direction, tap a different record while the transition is active and verify the image, caption and number converge to that record. Back and Forward should restore the expected destination and scroll position. Test a reversal midway through a transition and verify the motion continues from the visible frame.

## First screen

- Lead with the answer, period, units and the chart that explains it. Use one column with roughly 10–16 px gutters and 12 px gaps. Pair small metrics only when both values and their units fit. Remove repeated headings, decorative labels and instructions. Put longer context in the brief or a [floating information panel](#explanations-without-layout-changes) beside the chart title and download action. Keep qualifications that change the meaning visible.
- Keep the approved scene, branding and real cutouts. Recompose the four role cards including **Full dashboard** as 2 × 2 in portrait and 4 × 1 in short landscape when they fit. Re-cut puzzle joints, reposition art and reduce secondary copy before shrinking role names. Leave room for lift, reverse and the top-right theme switch. A single tap enters a role. Keep hover optional, support keyboard and reduced motion, and replay arrival on return.
- Put Home or Back, the short role picker, filters where applicable, the proposal PDF and one-tap theme switch on the existing action line. Keep the theme control at the right. Use concise labels with full accessible names. Keep the section tabs on one line. Under **More**, show the current page when it is selected. Preserve access to every page and the chooser. A chart should start immediately below navigation.
- Size plots from their containers. Reduce tick density while retaining every observation. Keep tooltips in bounds and provide touch, keyboard and readable values. For dense time series, show the selected timestamp beside playback controls. A month picker and seven-column calendar can replace a full-year grid. Keep the selected date and comparison scale across layouts.
- Use [compact results](rounded-controls.md#responsive-results) for wide tables. Show identity, current metric with units and sample or context. Retain true rank, sort, pagination, row details, drill-down, totals and export. Distinguish expanding a row from opening a record. Share state with desktop and restore position on return.

## Explanations without layout changes

Apply this on desktop and phones. Remove repeated prose, how-to paragraphs and commentary under chart titles. Keep the decision, result, period, units, essential caveats and actionable controls in place. Put useful methodology, definitions, exceptions, source links and longer explanations behind a small circled **i** in the existing heading or value row. Combine notes about the same metric. Omit the icon when there is nothing to explain.

Use the [Info component](../assets/controls/Info.jsx) with [its styles](../assets/controls/info.css) or a native equivalent. For example, place `<Info label="On-time rate">Departures up to 15 minutes after schedule count as on time. The denominator is all scheduled departures.</Info>` beside the measure when that definition applies. Use the actual definition for the project. Give the 16–18 px glyph a comfortable touch area and a meaningful accessible name. Keep it outside other buttons and links.

Open a themed, nonmodal floating panel above the page, anchored to the icon. Keep it outside normal layout and clipped chart containers. Fit the visible viewport, flip above the button near the bottom, reposition on resize, scroll long content inside the panel, and keep a close control reachable. Use tap, click or keyboard. Repeating the tap, tapping outside, Close or Escape dismisses it. Keep keyboard focus usable. Escape dismisses the active panel before an expanded viewer. Avoid layout shifts, changes to scroll position, dimming the entire dashboard or inserting a paragraph into the card. Verify that chart, card and neighbour bounds and document height are identical before opening, while open and after closing.

## Filters

**One sliders icon in an existing row.** No full-width trigger, separate filter row, stacked filter strips or permanent Reset button. When there are no applicable filters, omit the control and its space.

| Scope | Closed state | On tap |
| --- | --- | --- |
| Page or linked charts | Sliders beside PDF and theme. Count changed fields with a small badge. | One bottom sheet for the whole scope. |
| Independent chart | An icon on the same line as the title, info and download. Let the title wrap within its column. | Open a single picker directly, or a separately named sheet for related choices. |
| Playback, sorting, pagination or navigation | Keep the action beside its timestamp, result count or section name. | Operate directly. Put advanced date and time choices in the sheet and pause playback while editing. |

Use an approximately 20 px glyph with a 40–44 px round tap area. Match the current theme and show visible focus. Give the button a descriptive accessible name including the active count, expanded state and dialog semantics. Hide the badge at zero. Count fields differing from the role's defaults, including a nonempty search, once each. Keep decisive scope in the chart title, unit, date or result context. Never make someone infer the population from a number on an icon.

The rounded sheet opens from the bottom. Keep a short title and **Done** at the top, then labelled fields in logical order, then **Reset** and a live result count with its unit. Scroll the fields independently. Use a single column on the smallest screens. Pair short fields only when complete values fit, keeping search full width. Use 16 px input text, matching rounded menus and explicit selected states. Reposition for the keyboard and rotation. Respect the bottom gesture area. Keep open menus above the sheet and inside the visible viewport.

- Own values in the dashboard. Apply changes immediately to measures, denominators, eligible records and scoped exports. Keep fixed comparisons labelled. Preserve genuine zero results with a way to clear the filter. Reset only this scope to its defined starting values.
- **Done**, tapping the backdrop and Escape dismiss the sheet while retaining live changes. Close a nested picker first. Restore focus, avoid background scrolling and keep browser history clean. Do not exit the viewer or jump to the chooser when dismissing a filter. Preserve selections on rotation, theme changes, full-screen transitions and return from details.
- In React, use [FilterSheet.jsx](../assets/controls/FilterSheet.jsx) with [its styles](../assets/controls/filter-sheet.css) and the [rounded controls](rounded-controls.md). Render the trigger directly in the action group. The hook matches phone widths through 700 px and short windows through 960 × 510 px. For an embedded panel sharing a wide document, use its measured bounds instead. Keep a single set of controlled fields. The parent supplies the current count, reset and valid initial values.

~~~jsx
import {Choice} from './controls/Controls.jsx'
import {FilterSheet, useCompactDashboard} from './controls/FilterSheet.jsx'

function Actions({home, role, pdf, theme, region, setRegion, regions, rows}) {
  const compact = useCompactDashboard()
  const fields = <Choice label="Region" value={region} on={setRegion}
    opts={['All', ...regions]} />
  return <div className="review-actions">
    {home}{role}
    {compact
      ? <FilterSheet active={Number(region !== 'All')} summary={region}
          count={rows.length + ' stores'} reset={() => setRegion('All')}>
          {fields}
        </FilterSheet>
      : fields}
    {pdf}{theme}
  </div>
}
~~~

Use a nonwrapping flex action group with a flexible role picker and fixed-size buttons. Keep the sheet button directly in that group. Set `columns={2}` for pairs of short fields and use `className="sa-filter-wide"` for full-width items. Use `title` for chart scope and `onOpen` to pause playback. Use the same theme tokens as the surrounding controls. Keep the application’s Escape listener in the bubbling phase so it respects a picker, sheet or information panel that already handled Escape. On other platforms use an equivalent native sheet and toolbar.

## Case study and startup

When publishing a portfolio, use a single column of compact cards on phones. Give each a purpose-cropped preview, name and period, with Dashboard, Case study and a labelled PDF action grouped together. Two columns can work in landscape. On the case page show a clear return, preview, title, one-sentence finding, dashboard and proposal links, then the live comparison or scenario. Put findings, method with sources and limitations, and recommendations in labelled disclosures. Keep next-case navigation accessible.

Use high-resolution masters with responsive, compressed derivatives. Preserve genuine transparency and reserve image dimensions. Load the selected hero, critical styles, fonts and imagery first. Defer heavy charts and records until after first paint. Warm the selected case on intent when appropriate, respecting data saving. Share pending work with an immediate tap. Use a stable loading state and recoverable retry on failure. Avoid duplicate downloads and blank transitions. Keep the entrance intact on first open and on return.

## Full screen and safe areas

- Expand the outer viewer with the dashboard still mounted. Keep a visible labelled **Exit full screen** button in a dedicated host header, roughly 44 px tall, above the content on both chooser and dashboard. Keep it separate from role navigation. Give the frame the remaining height with `min-height: 0`. Avoid floating the exit over data or under the camera.
- Use the host viewport with `viewport-fit=cover` where supported. Reserve all four `env(safe-area-inset-*, 0px)` values in the outer layer once. Respect system navigation on touch. Where native full screen reports zero on a cutout device, use tested conservative clearances. Recalculate for rotation, shrinking browser controls and the keyboard. In a standalone view, the document owns the insets.
- If native full screen is unavailable or refused, provide an in-page expanded view using the dynamic viewport height (`100dvh` with fallback) and the same exit. Synchronise state on `fullscreenchange`. Handle Escape in the host and same-origin frame after menus and dialogs. For other origins use a supported, origin-checked message channel. Restore host scroll, focus and the existing dashboard state on exit. Do not push an entry for each click.

## Test the delivered experience

1. Inspect both themes in the actual embed and standalone layout. Try 320, 390 and 430 px portrait widths and rotate the same open view to short landscape, including a constrained frame around 553 × 251. Check enlarged text, long labels, touch, keyboard, reduced motion and a slow first visit.
2. Enter each role and visit every section including More. Check the first useful visual, all four role cards, no horizontal page overflow, legible totals and no cropped controls. Check the sliders share a row with a visible sibling at the narrowest size. Look for an empty row left by moved controls.
3. Pick two non-default fields, confirm the badge, actual count and an independently calculated result. Test search, zero matches, nested menus, Done, backdrop, Escape, Reset and changing theme. Rotate, drill into a record, return and check the same scope. Check exports and links. Verify the full desktop controls still work.
4. Simulate a cutout and gesture area, for example 59 px top and 34 px bottom in portrait, then 54 px sides and 21 px bottom in landscape. Hit-test Exit on the opening scene and inside a role, including the fallback view. Check browser Back returns to the chooser without replaying every adjustment.
5. Check the packaged or hosted copy appropriate to the requested delivery. Record the tested environment and distinguish emulation from a physical device. Recheck changed flows after fixes.
