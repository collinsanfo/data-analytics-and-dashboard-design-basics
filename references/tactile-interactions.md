# Tactile dashboards · construction and test guide

Preserve the feel of the controls across studies. Change composition, the object that carries the measure and how users enter the evidence. Hide titles on two candidate heroes. A reviewer should still recognise both subjects.

## Run the examples

Open [the template gallery](../gallery.html) locally. Select ADM or Stony Brook for an interactive miniature. Use the template recipe to build a project with an audited data adapter. The miniature shows the visual idea with synthetic inputs. The component names in this guide are implementation suggestions. Use the platform’s supported drawing and animation APIs.

## Adapt the compact instrument

Use this version for a single time series or an initial interaction prototype. In `Cover.jsx` give the period dial a bevel, inset lens, moving needle, embossed subject and a restrained highlight from the same light source as the controls. Bind the lens and a row of short liquid wells to the same primary measure and common maximum. Each well is a labelled button. Show the formatted value separately for precision. On narrow screens bring the wells close to the knob. Use the role chooser once, beneath the instrument.

Start a new project with one configuration and clean data adapter. Replace case-specific compile flags, names, title, default period, currency, route labels, fixed ID, text, default palette, image order, source links, PDF names, chart limits and preference keys. Remove unused branches when shipping one case.

- `build.cjs` packages the display extract plus management evidence, compressed data, local assets, reports and styles. `ui/main.jsx` maps source rows into chronological periods, measures, role routes and comparisons.
- `shared.jsx` owns Trend, summaries, role actions, playback and export. A measure needs a stable key, short name, format and definition. For an explicit delta use a number when known, `null` when unavailable and `undefined` for a previous-period calculation. Test the first date and missing prior values. Keep a zero baseline for nonnegative liquid bars. Use diverging marks for signed changes. Name any dashed comparator.
- `inputs.jsx` contains the menu, segmented switch, notes and filter sheet. `soft.css` and `layout.css` supply the ivory or graphite surfaces, restrained orange accent, rounded raised controls and inset wells. Keep focus rings and selected marks readable in both modes. Keep tabular numbers and space for the longest label and a negative sign.
- The role modules hold the decision tools. Trace one period through the title, bars, summaries, ranking, detail and export. Apply the same eligibility and comparison to every linked number. Label fixed-period evidence and disable irrelevant selectors.

## Wire the journey

A role opens its own first page directly. Give the complete version an Overview with the selector, trend, playback dial, comparison, summaries and drill-through. Retire a second “Explore trends” action that duplicates it. On a wide screen place the main chart and three compact diagnostics opposite the dial and breakdown. On phones keep the dial and chart in reach together. A note sits above the content and leaves chart bounds unchanged.

Keep role, page, period, metric, filters, selected record and playback in the parent. Push one history entry when leaving the cover. Replace it for role switches and internal tabs. Do not push filter clicks. A new explicit drill-through takes precedence over stale text search. Stop playback on a manual choice, grab, navigation or exit. Restore the selected date and theme on either Back action and replay the cover. Handle browser restoration as well as a fresh mount.

## Make the dial feel mechanical

1. In `Tuner.jsx` capture one primary pointer, focus without scrolling and read the centre and radius on press. Keep the entire rim draggable. Confine touch-action suppression to the dial. Release capture on completion or cancellation.
2. Compute angle with `atan2`. Unwrap successive angles using `((delta + 540) % 360) - 180` for differences in [−360, 360]. Ignore tiny radii. For a centre grab use the larger of horizontal or inverted vertical movement until the user moves around the rim. A short stationary tap may jump to a marked stop.
3. Animate the floating position continuously. Commit the nearest discrete value only at a crossed stop. A cyclic date ring spans 360° and wraps. A bounded scenario uses 290° with hard ends. Keep the visible value, needle, active well, slider ARIA text and arrow, Home, End and Page keys consistent.
4. Initialise Web Audio inside input handling. Blend a 44 ms metallic impulse with a quieter return about 7 ms later. Slightly vary pitch with direction. Accentuate end stops. Limit rapid bursts to three, around 21 ms apart, with at most 48 ms scheduled ahead. No audio on page load or automatic playback. Honour the speaker preference and continue silently if audio is unavailable.

## Couple speed to liquid

Call `stir(element, signedDegrees, elapsedMs)` on every movement, including motion between detents. The nearest active main element receives `liquidturn` events. Convert the rail and scenario sliders to the same signed signal. Keep input and drawing outside normal React renders. Keep the committed data independent of the animation.

`Fluid.jsx` clamps angular velocity to ±1,250°/s, uses damped tilt and ripple with separate phase per vessel and integrates in steps of at most 1/120 s. Start by moving a surface sampled across 24 intervals. Limit displacement by available headroom. Subtract the trapezoidal mean offset so motion preserves the measured level. A slow turn rocks the surface. A hard turn may throw droplets above roughly 195°/s, with more above 490°/s. Gravity brings drops back into the same vessel. Reverse momentum on direction changes. Stop the loop after the surface settles. Zero, full, absent and reduced-motion cases must never produce false levels.

## Paint the new theme

Measure the top-right button centre in viewport coordinates on every click. In `Theme.jsx` change the root palette once inside a View Transition. Reveal the new root from there to the farthest corner plus a small margin. The example uses 37 frames over 930 ms, a 72-point contour and nine leading drops. Maintain identical path topology, round the outline between adjacent points and merge drops before the final frame. Animate both directions. Cancel prior work on a second click and ignore stale completion callbacks. Fall back to an immediate switch for reduced motion or unsupported APIs.

For scenic covers use a softly lit daylight sun and a detailed round moon with limited glow. One optional reference is Ernie Wright’s Moon imagery from [NASA Scientific Visualization Studio](https://svs.gsfc.nasa.gov/5415/). Verify the terms before use and keep the credit accessible. Imagery is sourced separately. Change the sky, light sources and ground together. For interior pages keep a one-tap switch at the same corner. Preserve scroll, focus, period and filters.

## Prove the interaction

Run slow, fast and reversing sweeps across twelve o'clock using touch, mouse and keys. Compare wave amplitudes at a shared value and inspect the settled fill against its numeric fraction. Test silence, blocked audio, single clicks and a hard spin. Inspect both theme directions at start, midpoint and finish, including a second toggle during playback. Match control and chart bounds before and after each note. Test 320 and 390 px portrait, short landscape, tablet, desktop, hidden-tab resume and reduced motion. Verify the [actual delivery format](portfolio.md), including the PDF bytes and embedded full-screen exit.
