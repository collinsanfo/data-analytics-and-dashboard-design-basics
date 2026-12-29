# ADM · A working freight terminal

[Interactive design sketch](../gallery.html#terminal) · [Template chooser](../TEMPLATES.md)

Use this template when a reconciled total splits into a few categories whose shares change over time. One physical object holds each measure. The train and river show what the business does. Only the levels, labels and charts represent financial data. Start with the [interactive miniatures](tactile-interactions.md#run-the-examples) and the [decision calculations](worked-decisions.md).

## Fit the data to the objects

1. Keep one dated row per reported quarter and monetary fields in USD millions. The reference keeps twelve quarter ends in Filings and shows two full years on the dial. Q1–Q3 2023 use the earlier classification. The recast December 2023 observation supplies a baseline for the eight visible quarters in 2024–25. For a new case choose comparable rows using the actual basis and coverage, then align labels and baselines. Do not copy the positional slice in `ui/main.jsx` blindly.
2. In `Scenes.jsx` bind raw materials to `raw`, finished goods to `finished` and market inventories to `other`. Check each amount is finite, nonnegative and sums with the others to `total`. Set `level = amount / total` before display rounding. If a category is absent, mark the missing value, suspend the affected fill and show the reason. A nonpositive denominator has no valid mix.
3. Put net inventory and quarter in direct view. Show a short category name, percentage and dollar value on each vessel. The reference closes at $10.369bn with amounts of $1,740m, $2,407m and $6,222m. Those figures show value, without any inference about tonnage, remaining capacity or current shipments. Keep that distinction in the adjacent info control. A category's closing share and its contribution to growth answer different questions.

## Compose a scene with real depth

Draw a continuous sky, elevator structures, three unobstructed cylindrical faces, a railway, a quayside and open water. Leave calm sky beside the machinery for the title and total. Export matching day and night views with the same camera and empty tracks and water. Keep moving vehicles out of both backgrounds. Supply the art array in the order `yard-day`, `yard-night`, `moon`. Night lighting belongs on the gantry, windows, vehicles and reflections. Keep role controls reachable while assets decode.

Use the same image coordinate system for the art, fluid, scale text and rail. In the reference `.elevator`, left offsets and widths in percent are (32.33, 20.56), (53.89, 21.21) and (76.06, 21.20). The silo region begins at 34% of the image height and spans 43.52%. `terminal.css` positions the train's rail contact at 89.267% using its axle baseline. Re-measure every anchor on new art. Crop around all three vessels on phones, reposition the visible river independently and check the scale plates above the locomotive roof. Overlay a debug outline while calibrating. Remove the outline before delivery.

Place a real rotary tuner, sleeper-marked range input and individually tappable quarter labels in one assembly with Replay and Sound. Route all three selectors through the same `pick`. Keep pointer motion connected to the [liquid response](tactile-interactions.md). Changing quarter interpolates from the current level and leaves passing traffic in place.

## Refill without losing the selection

Maintain an entrance counter independently of the quarter. Increment it on explicit replay, actual light change and restored `pageshow`. Returning from a role remounts the scene. Key the liquid interiors, train and harbour by this counter. The reference starts empty, waits 175 ms at entry or 420 ms during the paint transition, staggers the vessels by 165 ms and refills over 1.46 s. Measure visible elapsed frames so a cold load cannot skip the refill. Cancel obsolete effects on a second toggle. Reduced motion shows the actual final levels with parked transport.

## Draw and dispatch freight

- In `FreightTrain.jsx` assemble independent locomotive, wagon, wheel, coupler and light layers. Cache repeating bodies. Position wheel centres on the rail and rotate each by distance divided by radius. The road engine, streamlined diesel and switcher pull six formations spanning two through seven wagons. Use covered hoppers for cereals, oilseeds and meal, tankers for soybean oil or ethanol and boxcars for packaged flour or feed. Derive the pause label from the wagons actually drawn.
- Reserve stacked containers for the water. `ContainerShip.js` and `PortVessels.js` supply a liner, a crane-equipped coaster, a smaller feeder and a tug with a low barge. Vary hull, bridge, deck height, stack pattern, draught and silhouette. Their length factors are 1, .88, .775 and .68. The illustrated cargo includes beans, peas, lentils and chickpeas. Verify future product and transport pairings against the business's product and shipping evidence.
- `Harbor.jsx` draws thin moving water bands, vertically inverted and attenuated reflections below the waterline, modest heave and pitch, bow spray and a widening stern wake. Reverse the travelling frame for westbound traffic, counter-mirror text and check headlights and wake direction. Keep the vehicle rigid. A tap pauses that vehicle and opens its manifest in place. Tap again or press Escape to resume.
- Keep two long-lived `traffic(count)` generators in `Traffic.js`, one per route, outside React mounts. Shuffle each list of designs independently and prevent a duplicate across deck boundaries. Draw the heading independently on each departure. Permit runs from the same side, changing direction after three. Jitter pace by ±10% and the gap by 0.48–1.62 seconds. Wait for the tail or stern to clear. A replay draws the next departure without restarting a fixed sequence.
- Integrate speed with elapsed seconds and visible width. The reference rail uses `baseSpeed × .49 × pace / 1672` visible widths per second. Water uses `.020–.025 × pace`. Tune for a deliberate passage on narrow screens. Cap elapsed steps at 85 ms, pause while hidden and clear the previous timestamp on resume. Recompute bounds on resize. For a single model, skip the deck's no-repeat swap.

## Route and test

Finance opens Overview, Procurement opens Movement, Analysts open Filings. Full dashboard combines Overview, the metric selector and playback. Keep Movement, Stress test, Filings and Decisions reachable. Link the movement to the dated filing, then compare Cash, Terms and Risk. Recalculate quarter and year comparisons from the appropriate base. Never recast an illustrative price sensitivity as a forecast.

Test every quarter, including an incompatible comparator. Watch a complete crossing in each direction and check direction runs with a controlled random stream. Exercise several decks, all six train lengths and all four ships. Test each manifest, a turn mid-refill, rapid theme reversal, dashboard return, background resume, reduced motion and a phone rotation.

For another industry, first choose the audited partition and an object that naturally carries it. For example, a recycling plant could use sorted material bays and collection vehicles. Replace the cargo vocabulary, route geometry, decision measures and role destinations together.
