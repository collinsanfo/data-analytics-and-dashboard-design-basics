# Google Merchandise Store · Checkout journeys

[Interactive design sketch](../gallery.html#checkout) · [Template chooser](../TEMPLATES.md)

Choose this design when teams need to distinguish lower traffic, lower completion and gaps in event tracking. The device is a selector. The session is the counting unit.

## Build the entrance and device

1. Set a short study title beside an animated wordmark. Use brand-coloured dots in layered waves that respond to touch or pointer movement and gradually settle. Let the wordmark replay on activation. Keep the four role shapes directly selectable with accessible names. Keep the entrance free of a toolbar, scene picker or playback controls. Use a still, low-contrast surface for the analysis.
2. In Product, centre one large monitor, tablet, phone or combined representation. Give the objects physical depth and readable silhouettes. Keep screens simple. Place the measured completion gauge and outcome values around the object where they remain legible.
3. Rotate through **Desktop → Tablet → Phone → All devices → Desktop**. Support a tap, horizontal drag and keyboard arrows on focus. Reverse cleanly. Avoid visible arrow clutter. Preserve vertical scrolling on phones. Drive the model, filter, gauge, comparisons, session list and export from one selection. Map Phone to Mobile in the data. Use a still for reduced motion and a simpler fallback without WebGL 2.

## Divide the analysis

- **Executive** — Compare monthly volumes and completion by device. Offer purchase after checkout and strict event order. Recompute the headline, trend and comparisons together. Split the change in purchasing sessions into the volume change at the earlier rate and the rate change at the later volume. In the example, December to January is −1,068 + 68 = −1,000 sessions.
- **Product** — Start on Desktop from the entrance. Let month and outcome selections narrow the evidence. Show counts as well as rates for purchases and **no purchase**. Split checkout paths into checkout alone, shipping without payment, payment without purchase, purchase outside strict order and ordered purchase. Selecting a path updates the device comparison and evidence list. Selecting it again clears that constraint.
- **Analytics** — Separate repeated events from distinct sessions. Inspect shipping recorded before the first checkout, timing tolerance, missing steps and duplicate starts. Expose a short timestamp sequence for a selected anonymised record. Investigate instrumentation before recommending a checkout redesign.
- **Full dashboard** — Start with all devices on fresh entry. Preserve compatible filters on role changes. Add daily replay, device comparisons, paths, timing sensitivity and the records behind the marks. Clearly label any all-month or all-device benchmark that stays fixed.

## Verify the denominator

The G2 event-count lead alone cannot support session paths. Obtain permitted event-level data with a pseudonymous user and session key, device, timestamp, event type and a reliable sequence for ties. Check missing keys and events spanning dates. Mark unresolved ties as ambiguous and rerun with those sessions excluded. Use the first checkout date. For the saved 92 days the five paths sum to 11,106 unique checkout sessions. There are 4,845 with a later purchase, including 3,291 in strict order and 1,554 outside it. There are 6,261 without a later purchase. Keep the three purchase sessions without checkout outside that denominator. Repeated events do not prove additional orders. Flag possibly truncated boundary days.

Recheck every device and month against independent counts. Compare both definitions, count and percentage modes, no results and a reset. Turn four times, reverse once, switch via the filter and check the exported slice. Test touch, keyboard and fallback rendering.

Test the exported page offline with a fresh session and a deep link.
