# Stony Brook · A campus that grows into view

[Interactive design sketch](../gallery.html#campus) · [Template chooser](../TEMPLATES.md)

Choose this template when many records belong to recognisable places or departments and a leader needs to decide where to look first. Let people change year and direction of change, then open a ranked list by touching a place. Keep the whole dataset available through the role routes. Start with the [interactive miniatures](tactile-interactions.md#run-the-examples) and [decision calculations](worked-decisions.md).

## Map the comparisons

Use annual counts at course-listing grain with a stable ID, school, department, code, title and ordered `values`. Keep blanks null. Pair the counts at `i` and `i + 1` for comparison `i`. Eleven source years yield ten comparisons. The earlier year supplies the baseline for the first selectable year. Preserve the baseline when rebasing the series or filtering a school.

Compute campus registrations from every reported count that year. For a department pin, select only courses with both observations. Sum positive deltas for Gains and negative deltas for Declines. Rank descending for gains and ascending for declines. Keep the minus sign on decline pins, even if the comparative chart shows a positive magnitude labelled Losses. An unavailable comparison gets an unavailable state. Where there is no movement in the chosen direction, avoid implying that a course moved.

For the 2024–25 example the campus reports 257,183 registrations. Matched listings gained 30,740 and lost 18,252. New or returning listings added 8,989 and unmatched prior listings removed 8,902. The net increase is 12,575. The four buildings are selected departments. Their figures are neither the campus total nor a count of individual students.

## Stage the landscape

1. Compose a borderless landscape from sky to floor. Leave a quiet area at upper left for the title, registrations, Gains/Declines switch and tactile year dial. Keep the sun or moon at the top right and give the model the breadth of the scene. The role controls sit on the foreground. Preserve the horizon behind them. Avoid framing the campus in its own card.
2. Keep the perspective, sun direction, footprints and horizon identical between lighting states. Prepare separate images for the clear ground, finished day and night buildings and matching skies. Remove fixed people where animated figures will travel. Light windows and paths at night. Preserve a clear silhouette at the roofline. Use original geometry for new scenes, with fixed ground anchors, distinct object depth and independent rigid parts.
3. For the original example the asset order consumed by `Scenes.jsx` is `walk-day`, `ground`, `walk-night`, `moon`, `sky-day`, `sky-night`. The campus coordinate space is 1672 × 941. `Garden.jsx` shares the skyline boundary between both final views. Keep that boundary, the object footprints, path masks and pins in the same space. For new artwork, redraw them against the new frame. Never stretch a complete screenshot to simulate 3D motion.
4. Let the sky layer extend beyond the skyline. Fade the distant ground into the horizon. For phones, place the title and dial above the model, crop unused margin and adjust the scale and offset of the entire model including labels. Inspect the clock tower, all pins and their tap areas at 320 and 390 px before finalising the crop.

## Choreograph the entrance

- Keep controls usable immediately. Decode the ground and both lighting states. Begin with bare ground. Use a generation ID or an effect cleanup flag so a slow decode cannot resurrect a cancelled entrance. Provide the settled scene if animation is unavailable.
- Sort the objects by ground depth. For each, store its footprint, root, outline, start delay and spring response. Rise from the footprint, with a small overshoot and a soft touchdown. Keep walls straight. Use a quicker spring for trees and let the canopy open after the stem. As the base lifts, diffuse its shadow. Restore contact at rest.
- The example uses spring stiffness and damping pairs (169, 7.8) for buildings and (315, 9.3) for trees. It starts after 75 ms on entry or 420 ms during the paint reveal. It blends the last background details from 1,675 to 2,135 ms, then hands off to the settled image without shifting the silhouette. Use these as starting values for this artwork.
- Trigger a fresh entrance on mount, explicit replay, actual day/night change, role return and a persisted `pageshow`. Cancel the previous animation frame before starting another. Preserve the selected year. Keep the active Gains/Declines choice through lighting changes and replay. Changing year alone updates amounts in place. Reduced motion goes straight to the final frame with stationary people.
- Use restrained daylight and a textured moon with a small halo. Swap sky, floor, building lights, shadow colours and figure lighting together. Inspect the beginning, midpoint and end of the paint animation. A dark overlay on a daylight photograph leaves the windows unlit.

## Put people on the paths

In `Walkers.jsx` the example uses 17 pedestrians and two cyclists. Mark waypoints at foot level and smooth each route. Resample curves by cumulative ground distance, with vertical displacement divided by the perspective depth factor (.49 here). Advance by distance per second, using the tangent for facing. Stagger starts and vary pace, clothing, group spacing and stride length. Tie opposite arm and leg swings or the bicycle crank to distance travelled. Vary scale with depth and keep contact shadows beneath the feet.

Depth-sort the cast and mask them behind foreground roofs, trees and railings. Reject paths through walls or across lawns where no path exists. Draw the moving layer only after the scene settles. Around 30 frames per second suffices here. Pause when hidden, resume without a jump and clean up observers on exit.

## Connect pins and decisions

In `Scenes.jsx` the four (x%, y%, delay in ms) anchors are Applied maths (54, 29, 770), Physics (86, 35, 1110), Music (49, 61, 1260) and Biomedical (82, 74, 1480). Reveal a label as its building settles. Use actual buttons with full department names, signed values and keyboard focus. A pin passes department, order and leading listing ID into Courses. Clear a stale search or conflicting filter. Match the first visible course to the pin's period and direction.

Leadership starts at Overview. Scheduling starts at Review with an adjustable shortlist. Analysts start at Courses with search, history and export. Full dashboard combines Overview, playback and comparisons. Keep Growth, Review, Courses and Decisions reachable. Use Teaching, Access, Careers and Savings to test causes and choices. Separate an investigation list from a removal decision. Protect required courses and verify capacity, timetable, unmet demand, substitution and avoidable cost.

Test both directions on every pin, the first comparison, an empty school, a course that disappeared and returned, and a protected low-volume exception. Check one-step Back, re-entry after changing year and repeated theme reversals. For a hospital or factory, substitute wards or production zones, rebuild the paths and replace the registration denominator and safeguards with the appropriate service constraints.
