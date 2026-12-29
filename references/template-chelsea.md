# Chelsea · Stadium and folded puzzle

[Interactive design sketch](../gallery.html#chelsea) · [Template chooser](../TEMPLATES.md)

Choose this design when separate audiences share a competitive outcome and need to examine the same underlying events. The puzzle visually joins their decisions. The numbers below are checks for the original three seasons. Recompute them for any other extract.

## Establish the result before drawing the table

1. Ask which part of the 17-point decline the coaching staff should investigate. Use one fixture record, two team appearances and an ordered goal log keyed by fixture. Sort by kick-off, preserve stoppage time within the correct half and award own goals to the beneficiary. Keep the focal club’s score first in a team view, including away games.
2. Reconcile half-time and full-time scores to the goal log. Preserve official results when repairing missing events. Record the source for every correction. Compute official points after deductions and apply the competition's tie-break rules. Check 1,140 fixtures, 114 Chelsea matches and 3,406 goals in the [worked example](chelsea-example.md).
3. Compare cumulative points at equivalent games played. The final nine contributed 16 of the 17 points lost year on year. The home decline of 15 overlaps that window. Expose the intersection through fixture filters. The 13-point gap to fourth measures a different question.

## Build the entrance

- Extend [StakeholderEntrance.jsx](../assets/chooser/StakeholderEntrance.jsx) with `format="puzzle"`. Follow the [integration example](role-entrance.md). Supply Board review, Coaching team, Match analysts and Full dashboard in that order. Give each a decision label that its first screen supports. Place Brief and the single-action theme control together at top right.
- Fill the viewport with a stadium photograph under a directional blue gradient. Anchor a large transparent crest beside the season title and dates on the left. Layer separate player cutouts on the right, behind the controls. The portable starter accepts one `subject`. To reproduce the pair, add a second positioned image inside its stationary subject wrapper or export a transparent group. Keep faces clear at narrow widths. Use permitted high-resolution originals, inspect the 3840 × 2160 crop, serve smaller transparent WebP variants on phones and reserve image geometry so the buttons work before decoding completes.
- Use [cuts.json](../assets/chooser/cuts.json) for complementary tabs and sockets. Match every pair of joints at the same scale. Switch from four pieces across to a dedicated two-by-two cut on phones and portrait tablets. Simply wrapping the row would put tabs on outside edges. Clip folds, surface texture and reverse artwork to each silhouette.
- Set the role name between opposing folds. Build the folds from a lit face, sharp crease, dark underside and contact shadow in the brand palette. On the reverse fade a triangular pattern behind one decision statement. Keep icons, photos, gold trim and miniature dashboards off the pieces.
- Put the front, back and seven thin bevel layers inside the rotating wrapper. Only its blurred shadow stays on the floor. Start with 1240px perspective and 32° tilt, reducing to 20° on phones. Raise the hovered or focused piece, level it, then turn it 180° after about 105ms. Mirror the reverse cut while keeping text readable. On a tap briefly reveal the statement and settle automatically. One tap opens the role.

## Make the entrance lead somewhere useful

Mount the destination during the fall. Give leading images a bounded decode window of about 320ms and allow two paint frames. Slide the cover up as the page rises over the same distance in about 720ms. Use one history step for entry. Keep a direct home action and a role picker on every page.

| View | First decision and next action |
| --- | --- |
| Board | Review finish, points and gap to fourth. Compare season momentum and open the relevant run of games. |
| Coaching | Separate protecting home leads from conceding first in the run-in. Open selected matches, opponents and the change scenario. |
| Analysts | Start with a flagged fixture queue. Filter by incident, inspect the ordered scoring log and return with the same filters and scroll. Count unique matches separately from events. |
| Full | Open Overview, then expose every specialist page, all comparisons and the simulator. |

Give Season totals its own visible heading, aligned seasonal columns, proportional win/draw/loss strips and shared scales for goals. Style the league table with crests, real rank, points, form and a highlighted focal row. Size the first page to include Chelsea at its actual position. Keep the selected season, sort indicator and numeric comparison clear on phones.

## Prove the interaction and the decision

- Repeat the four home leads still held at minute 60 as one-goal wins, keeping Chelsea goals fixed. Update both sides of each result. The sample yields 62 points each for Chelsea and Villa, with Chelsea fourth on goal difference. Reset must restore tenth. Exhaust all 128 subsets of the seven eligible home leads.
- Record a slow lift across a joint. Check shadow only, clear reverse, no flicker and no accidental neighbour activation. Test keyboard, one-tap entry, reduced motion, browser Back after repeated tabs and direct entry.
- For a branch network, replace fixtures with branch-period records and the stadium with a permitted site photograph. Reconcile branch rankings to the eligible cohort and assign each piece a distinct decision before adapting the art.
