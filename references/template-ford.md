# Ford · After Dark

[Interactive design sketch](../gallery.html#ford) · [Template chooser](../TEMPLATES.md) · [Verification walkthrough](ford-verification.md) · [Independent CSV checker](../scripts/verify_campaigns.py)

Use this design when an event can cover several products, the same product can appear in several events, and the number of cases and size of the workload tell different stories. Examples include recalls, service interruptions, supplier quality and insurance events. Make the first decision explicit. Does the team need more people to open cases, specialist capacity for the largest interventions, or a review of previous work?

The sketch uses four synthetic periods and six campaigns per period. Try the largest one, two and three together, then switch to review. The six lamps change from a share scale to one mark per campaign. Label the encoding on each switch. The complete historical study below used real filings and a separate production interface. It is not bundled with the teaching sketch.

## 1. Define the decisions

| Owner | Decision and baseline | Evidence that could change it | First view |
|---|---|---|---|
| Quality executive | Allocate capacity across product lines or concentrate it on a few large campaigns. Compare the last two complete years. | The increase disappears when the largest filings are removed, or actual service demand does not follow exposure. | Scale, annual concentration and the largest campaigns |
| Recall coordinator | Schedule intake separately from parts and software work. Compare the same months and review the busiest dates. | Service appointments, lead times or actual hours peak in different months from report receipts. | Monthly volume, repeat groups, affected components and notice intervals |
| Safety analyst | Decide which earlier repairs warrant checking against shop records. Check interpretation and counting before escalation. | Different wording, a superseded campaign, missing dates or a join error changes the candidate list. | Repair review, evidence groups, duplicate exposure and individual filings |
| Full dashboard | Resolve disagreement between the three perspectives. | The result changes with the selected population, calculation or evidence. | Monthly, Scale and Repair review switches plus all comparisons, reader and exports |

Set a reporting cutoff, what constitutes one case and the source of the population measure. Keep every detail ID. Name the unit on the chart. Retain the source text needed to challenge a classification. The [worked verification](ford-verification.md) covers field positions, row counts, exclusions, evidence rules, exact calculations and failure cases.

## 2. Choose a scene before production

If asked for three concepts, give each a different subject treatment, composition, physical interaction and decision view. Supply images showing the hero and the interior at comparable sizes. Keep any selected feature intact. When the request is for design approval, stop before coding a new dashboard.

After Dark uses a rear-facing coupe at night on a rain-soaked road. The production study returned to the approved rear artwork after rotating models showed distorted rear geometry and sliding movement. Keep one convincing view if a full turn cannot be supported. A fixed-view illustration is a visual identity for the study. It does not imply the dataset covers one vehicle.

- Set the small authorised brand mark upper left, a thin extended title and the period centrally above the roof, and a one-touch theme control upper right. Set four readable role names low over the pavement. A fine underline, focus outline and brake response identify the active choice. Keep labels clear of the wheels and phone safe areas.
- Use the available width for one grounded object. Leave negative space for the title and use restrained highlights. No enclosing toolbar, floating cards, carousel or 360 control. If other vehicles are required, inspect front, side and rear geometry, wheel alignment and licences before offering rotation. Tie wheel angle to distance travelled divided by wheel radius. For turns derive steering from wheelbase and path curvature.
- Obtain artwork, textures, fonts and brand-use permissions separately. Record provenance, attribution and rights for each. The Ford study used an approved fixed rear image and the [Asphalt 02](https://polyhaven.com/a/asphalt_02) road texture. Use original substitutes in reusable public examples. Never present an independent analysis as an official manufacturer service.

## 3. Compose and animate the hero

Make a scene graph with a cached environment, moving vehicle, body-local water and lights, projected road and reflections, and a separate semantic control layer. A single elapsed-time clock drives all layers. Assign each object a rest pose, trigger, trajectory, contact point, occlusion order and return condition.

| Layer | Motion and material | Test |
|---|---|---|
| Pavement | Project asphalt towards a common horizon. Use fine roughness, tyre contact shadows and broken reflections tapering into the distance. Use a bright wet road in daylight and a low-key reflective surface at night. | Both themes have a visible floor. The car never floats or carries a rectangular patch of road. |
| Car | Anchor the rear to the tyre contact line. Use a small acceleration pitch that settles. Project distance, contact and scale together. | The rear stays aligned throughout. Measure projected width and wheel contact at the start, midway and end. |
| Brake clusters | Fit masks to all six individual light strips and a centre stop lamp. Ease red up on hover, focus and touch-down. Release on departure. Synchronise reflected red light on the pavement. | Test left, right and centre separately. Neither labels nor the entire body should flash. |
| Guide lights | Place repeated arches at fixed world distances. Use the same projection to position reflections. Sweep a travelling highlight across the body as it passes each arch. | The car can go behind a foreground arch and in front of a distant one. The highlight travels with distance. |
| Rain | Layer fast foreground streaks and slower distant rain. Stop distant drops at the silhouette. Anchor beads and rivulets to roof, glass and spoiler coordinates. Let drops speed up, merge and fall off edges. | Distant drops stay behind the car. Surface drops follow the car through scale and return. |
| Impact and spray | Give ground impacts short-lived expanding rings. Drive paired tyre spray from signed speed, with momentum and fading particles. Cache static textures and reuse particle storage. | No continuous tyre wake while parked. Wet-road colour and reflections change with theme. |

### Timing and interruption

These are calibration values from one composition. Retune them to the replacement vehicle and viewport.

1. For a 1672 by 941 reference, set **park** to rendered stage width divided by 1672. The rest contact is at image row 852. The horizon is 308 reference pixels above contact. Recalculate both on resize. On the first visit settle immediately into the parked pose.
2. On role activation capture the role once, prevent double entry and create one history entry. Spend the first 8.7% of a 2.77-second trip on the brake cue. For normalised time u, use k = max(0, (u − 0.087) / 0.913). Travel distance is 20.8 × k^2.21. Scale is park × 4.25 / (4.25 + distance). Contact height on screen is horizon + 308 × scale. Derive spray speed from distance over elapsed time. Let an arch highlight peak every 3.9 world units.
3. At roughly 90% of travel reveal the prepared dashboard beneath the cover. Finish the handoff cleanly, transfer keyboard focus and stop hidden weather work. Keep role switching inside the dashboard independent of the hero.
4. The logo, Escape and browser Back take the same route home after menus or the reader close. For uninterrupted return, reverse from full travel in about 2.47 seconds. Turn on white reversing lamps, slow into the parking spot, bring the labels back around 78%, brake gently and settle. Re-enable controls once the vehicle stops.
5. For an interrupted departure snapshot actual progress p between 0 and 1. Cancel the previous completion callback. Return in min(2470, 800 + 1670 × sqrt(p)) milliseconds using p × max(0, 1 − u / 0.928)^2.13 as the remaining travel fraction. Repeated input must never expose an abandoned dashboard.
6. Bound elapsed steps after a stall. Pause work in hidden views, rebuild cached lighting on theme or size change, and avoid an always-running loop with reduced motion. Provide a stationary scene and direct navigation for reduced motion. Avoid automatic sound.

## 4. Build the dashboard from the decisions

Use a calm background, restrained automotive red, silver neutrals and one amber review signal. The hero can be cinematic. Keep the evidence still while it is being read. Use one dominant comparison per screen, fine typography with tabular figures and a few compact controls. Keep the theme control at the top right in each role. Put one filter icon beside existing controls. Anchor menus beneath the trigger with collision handling. Short info notes overlay their target without changing the layout.

| Instrument | Value and interaction | Guardrail |
|---|---|---|
| Monthly lamps | Twelve months. Lamp height tracks potential units, small dots count filings. Six columns per row on phones. Show busiest month and largest unit month as different shortcuts. | Heading shows the selected period, not an automatically highlighted month. In the combined view each month pools the selected years. |
| Scale | Use three light clusters for annual totals and the annual top-five share. Show count beside units. | Sum the separately ranked annual values when combining years. The pooled concentration ring is a distinct calculation. |
| Repair review | One mark per campaign. Exact phrase, additional evidence and remaining cases use separate encodings. Each count opens the supporting IDs. | Label the wording and classification. Supplement colour with text and shape. A flag can trigger a review but cannot diagnose failure. |
| Twin gauges and odometer | Left dial shows share of campaigns, right shows share of potential units. A dot marks the comparable prior period. Odometer shows selected units. | One cohort and two explicit denominators. Show unavailable for undefined shares. Exclude missing notification dates from both sides of that timing calculation. |
| Model comparison | Two make or model selectors, common share in the centre and a three-part strip for left only, shared and right only. | Divide the intersection by the union. Click any segment to inspect the distinct cases. Check identical, disjoint and partially overlapping selections. |
| Annual change and concentration | Show year totals, top five, remaining share and an exclusion slider. Show annual remainders and their change. | Use the same effective exclusion count for slider, comparison, CSV and accessible text. Calculate a growth share only when interpretable. |
| Component ranking | Rank the leading families, retain a selected family outside the leading group, and offer inclusive or single-family scope. | Mark the retained alternatives. Keep the single-family filter global. Never add overlapping exposures. |
| Calendar and distribution | Use a 36-month intensity grid split into two half-years on phones. Offer distinct campaign-size bins and a receipt-to-recorded-notice histogram with median and missing count. | Label inclusive bounds, distinguish absent dates from zero days and keep phases of owner notices separate from compliance claims. |
| Recurring filings | Group by make, model, model-year code and family. Show row-level evidence and a separate software-remedy breakdown. | Shared keys indicate recurrence of a label. A repeat defect, failed fix or common cause requires separate evidence. |
| Counting checks | Compare a single campaign total with the sum after a naive join. Show overlap separately, including the duplicate contribution. | Keep these as explicit diagnostic comparisons. Never feed an inflated sum to another chart. |

For the gauges use the eight definitions in [verification](ford-verification.md). Give each specialist a short list relevant to the decision and expose all eight in Full. Put metric labels beside counts wherever switching units could change the apparent ranking.

## 5. Preserve the reader’s place

1. Open a single inline filing reader on demand. Keep a compact search, result count and previous, next and position controls. Start grouped results at the largest campaign, ordering ties by ID. Start an individual link at the requested filing. Preserve the input position while typing.
2. Index campaign ID, manufacturer code, make and model, full component paths and defect text. A make-only query must match the vehicle records. Hide empty codes. Show defect, remedy and notices, component details and grouped model years behind separate disclosures. Preserve gaps in model years.
3. Record the original selection, query, sort position and focus before following a reference. A cited filing may fall outside the filters. Display its receipt year and a local return control. Closing the reader restores the original dashboard. Export the visible filing when following a citation.
4. Supply separate CSVs for the dashboard selection, annual analysis, matching reader results and one filing’s vehicle rows. Preserve IDs and empty values. Test spreadsheet quoting and formula protection. Carry the applied filters, effective exclusions and evidence fields with each relevant export.
5. Use native buttons with persistent keyboard focus and explicit accessible names. Keep the chart usable without hover. Change existing state on role or filter switches so one Back action returns to the cover. Test deep links separately.

## 6. Challenge and deliver

Use the [worked audit](ford-verification.md) before approving a release. Check both the evidence and its presentation. Preserve the previous working build and add a regression case for each defect. Pair every recommendation with its decision owner, review window, possible confounder and stop condition.

Prepare a bookmarked PDF with a decision cover, annual concentration, monthly planning, repair evidence and counting controls. Publish a matching text edition locally. Embed the reviewed PDF in the offline dashboard. Download it from the real document menu and compare its bytes to the standalone file. A public release requires separate scope and access checks.

The [release guide](release.md) covers permissions and rollback. Record the test environment, errors, thresholds and rerun result in the [acceptance sheet](../assets/worksheets/acceptance.csv). Measure native device performance separately from a desktop browser’s phone emulation or a fixed-frame preview.
