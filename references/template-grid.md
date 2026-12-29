# NESO · Close-up machinery and event replay

[Interactive design sketch](../gallery.html#grid) · [Template chooser](../TEMPLATES.md)

Choose this template when a team must decide **which events to review, when to look and what a narrower review would miss**. Pair a full-screen working machine with a time series that can be paused and inspected. The turbine illustrates the sector. Its speed carries no information about wind output or electricity demand.

## Reconstruct the decision

The reference uses the C7 Great Britain historic demand file and the previous year. Work from `neso/analysis.md`, `verify.py`, `analyse.py` and `snapshot.py` when available. Treat these numbers as regression checks for the original snapshot.

1. Key each half-hour by local settlement date and numeric period. Construct consecutive UTC timestamps and convert to Europe/London. Keep the zone beside repeated times. Expect 46, 48 or 50 readings per local day. Flag gaps before differencing.
2. Compute change in transmission system demand (MW) **before filtering**. Use the final 2024 reading for the first 2025 change, 26,215 − 26,008 = +207 MW. Retain all 17,520 changes in 2025. Leave the first 2024 change unknown without its predecessor.
3. Keep separate indexes for maximum level and fastest rise. Compare 20 November at 06:00 GMT (+4,026 MW) with 24 November at 17:00 GMT (47,760 MW, up 815 MW). Reconcile the first increase to national demand (+2,822), gross exports (+1,205) and pumping (−1). Check station load and residuals. Sum outward flows before netting links. Avoid adding embedded generation twice. Keep published values and log the 34 unexplained component differences in 2025.

## Stage the machine

The authored files live in `neso/app/src/content/dashboard/`. Use these proportions as starting points for the requested close-up.

1. In `Entrance.jsx` and `entrance.css`, layer licensed coastal photography, a dark navy gradient, fine curved current lines and a transparent rotor canvas. Keep the title left and the hub around 73% across and 31% down. Let blades travel beyond the viewport. On phones move the hub toward 77% across and 24% down, mask the title edge and darken behind the choices. Give the canvas no pointer hit area.
2. In `Rotor.jsx`, fix the tower and nacelle. Space three tapered, twisted airfoils 120° apart. Flag the hub, sockets and blades as moving vertices. Rotate their positions and normals about the shaft before camera projection. Enable depth testing, cast a moving blade shadow on the mast and ease camera lean toward the pointer. Crossfade the sky and interpolate the shader lighting together.
3. Advance by elapsed time, approximately one revolution in 8.7 seconds. Clamp elapsed time to 65 ms, skip hidden frames, cap render width at 2,000 pixels and resize with the scene. Provide a shaded Canvas 2D fallback. Release animation frames, observers and GPU resources on exit.
4. Put Zoom (1.04× to 1.72×), Pause and appearance at top right. Start paused with reduced motion. Arrange four numbered photographic buttons across the bottom, two per row on phones. Flip on hover or keyboard focus to a teal reverse with one short decision label. A tap opens the audience directly. Mount the destination under the departing scene and reveal after first paint with a bounded image wait. Restart the rotor on return when motion is enabled.

## Build four ways into the evidence

Use DM Sans, aligned numbers, mint accents and rounded controls. In `DashboardContent.jsx` share audience, section, interval, month, threshold, window and record scope. Give drills a named return restoring selection, pagination, focus and scroll. Browser Back should reach the chooser in one step. On phones place the [filter icon and floating notes](mobile.md) beside existing controls.

| Entrance | First useful interaction |
| --- | --- |
| Executive | In `Annual.jsx`, show both extremes, then synchronise the two daily charts by local time. Pause on a matched point. Reset restores the two distinct events. |
| Grid planning | In `Planning.jsx`, open the selected month's largest rise. Switch Top 1 to Top 5. Show the seasonal rule weakening from 12/12 to 45/60 in 2025 and compare 35/60 in 2024. Link each hour cell to its event. |
| System analyst | In `Inspect.jsx`, rank exceptions, replay adjacent readings and switch the component ribbons to a table. In `Flows.jsx`, connect each market's net exchange to its individual links. |
| Full dashboard | Open the daily heatmap. Carry a selected interval through Replay, Power flows, Test windows and Records. Scrub by keyboard and export every matching row across pages. |

## Test the recommendation and the delivery

Compare morning (06:00–07:00 starts), afternoon (16:00–17:00), seasonal (afternoons March–August, otherwise mornings), both and all-day coverage. At the proposed +2,500 MW cutoff the two daily windows cover 145 of 151 rises in 2,190 checks. Export six exceptions and replay 30 April at 18:00 BST (+3,018 MW). In the [decision paper](decision-papers.md), compare extra spring checks with a two-hour forecast trigger. Score coverage, staff minutes, false alarms and largest miss across the full trial. Six selected exceptions alone cannot establish false-alarm rates or reserve needs.

Test the delivered HTML offline. Inspect slow and fast rotor motion, a resize, the chosen role entrance, return, filtering, theme changes and reduced motion on phones and desktops.

For a manufacturing line, replace the turbine with a working conveyor, the settlement period with a logged interval and the windows with shifts. Rebuild the comparison around peak load, fastest backlog increase and exceptions missed by shift inspections. Derive new thresholds from the operational decision.
