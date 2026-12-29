# British Airways · Aircraft and photographic cards

[Interactive design sketch](../gallery.html#airline) · [Template chooser](../TEMPLATES.md)

Choose this design when an organisation needs to compare performance across a network and select a manageable pilot. A travelling subject connects the entrance to the analysis. Keep the two visual layers distinct. The aircraft introduces the study. Only plotted records, counts and labels convey performance.

## Model the decision

- Keep “Can five routes bring departures to 85% on time?” in planning. A suitable chart title is “Five-route punctuality scenario”. Label the threshold as proposed. In the Heathrow example use the UK Civil Aviation Authority’s annual and monthly arrival/departure reports for 2024 and 2025. Filter scheduled Heathrow departures by operating airline. Keep peers in a separate table.
- Each observation summarises movements for an airport, destination, carrier, direction, service type and period. Preserve original names and join airport codes, coordinates and regions through a checked crosswalk. Keep inactive destinations out of active counts. A missing seasonal service has no punctuality rate.
- Reconstruct counts from published percentages and reconcile the nine mutually exclusive time bands to matched departures. Check monthly counts against annual counts by destination. For 2025, 120,526 matched + 1,371 cancelled + 1 unmatched = 121,898 scheduled. On time is 93,519 early or at most 15 minutes late divided by 121,898. For estimated delay hours, multiply each published mean by its matched volume, sum and divide by 60. Use annual means for annual estimates because monthly means round separately.
- Benchmark shared destinations. Apply the annual volume minimum to each carrier independently, pool eligible peers per destination and weight by the focal carrier’s traffic for that measure. Show how moving from 365 to 300 matched departures changes coverage and rankings. Check changes within common route-month pairs separately from shifts in service mix.

## Construct the flight and cards

1. Layer an open sky, a transparent aircraft and the brand mark. Put a short title, hub and year opposite the aircraft. Keep the horizon clear of the cards. Use approved media for the intended audience. Replace any private-use cutout before public reuse. Place the brief and one-click appearance control at top right.
2. Follow [the React integration](role-entrance.md) with `format="business"`, a separate `subject` and `flight="right"` for a right-facing plane. Keep lettering in its original orientation. Supply four distinct `photo` crops and tune `crop` or `photoStyle` by role. Arrange four separate cards on a plane tilted about 25°, reducing to two columns and 20° on phones.
3. In [BusinessCard.jsx](../assets/chooser/BusinessCard.jsx), use the same 320 × 184 outline for the top notch, turned lower-left corner, five edge layers, both faces and shadow. Place the role on the left, a tightly cropped monochrome photo in a diagonal window on the right and two blue diamonds beneath. On the reverse use a navy quilt, silver studs and a dark wash behind the decision statement. Lift the whole print before flipping. Keep the shadow alone on the floor.
4. On first open and every return, hide only the aircraft until its image decodes and layout settles for two frames. For the reference flight, start just beyond the left edge at 67% scale and ease upward into position over 1.24 seconds. Use rendered bounds to calculate travel. On selection read the current transform before cancelling arrival. Continue the climb off the opposite edge over about 630ms for an already raised card or 890ms for a fresh tap. Start rendering the role immediately and slide it up while the plane exits. Cancel pending callbacks on interruption. Reduced motion should open the role directly.

## Connect each view to evidence

| Destination | First action and continuation |
| --- | --- |
| Board review | Show annual punctuality, prior year, target gap and shared-route benchmark. Open trends at the selected month. |
| Operations team | Rank estimated delay hours. Select a severity band and month, inspect burden and carry a shortlist into the annual simulation. |
| Route analysts | Set the traffic minimum, inspect recurring misses and compare two routes. Keep the destination and measure when opening peer comparisons. |
| Full dashboard | Open Overview, then expose Routes, Delays, Airlines, Trends, What if? and Priorities. |

Synchronise month playback with the globe, headline measures, destination details and top five. Add a searchable airport picker and a recenter button alongside drag. Indicate that arcs connect endpoints and may include stops. On phones surface the active sort measure directly and expand each row for secondary figures. Use a single filter icon in an existing control row.

Test a reduction in minutes separately from a change in late-flight counts. At fixed 2025 volume the proposed target needs 10,095 more on-time flights. Even moving all 3,389 late flights on the five selected routes inside the threshold reaches only 79.50%. Carry the remaining 6,706 into the proposal. Request unrounded minutes and operating records before assigning causes or committing resources.

## Verify and adapt

Test a cold launch, a tap during arrival, all four roles, repeated tab changes and one-step Back. Confirm the flight returns without reloading. Compare settled screenshots before and after interior-only revisions. Capture a fresh approved baseline. Open both PDFs from the brief offline and in the embedded viewer.

For distribution, substitute a permitted vehicle cutout, depots and delivery corridors. Define the promised delivery window and treatment of cancellations before rebuilding the benchmark and pilot.
