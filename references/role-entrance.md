# Shared stakeholder entrance

Use this pattern when a project has several decision makers and a shared dashboard. A direct link to a specific view opens that view. Preserve any requested single-audience or text-only delivery.

## Start with the people

Use the [decision requirements](stakeholder-views.md) to choose three short role labels, a decision label for each reverse and a first view with the finding. Keep Full dashboard as the fourth choice, with access to the full permitted analysis. Assign each view its own useful detail and next action. When adding roles to an existing project, check that the original pages, calculations, source actions, scenarios and deep links still work.

| Context | Executive | Manager | Specialist |
| --- | --- | --- | --- |
| Airline | Compare punctuality with peers and trend | Locate the routes driving delay burden | Inspect a route and month, its volume and delay bands |
| Retail | Assess the margin gap | Compare category and branch contributions | Inspect eligible orders and returns |
| Manufacturing | Weigh the cost of lost yield | Compare lines and shifts | Review batch evidence and defect records |

Use measures the source supports. For an airline with monthly records, the specialist should be able to trace a result to the corresponding month and route. An individual flight, live status or cause needs separate evidence.

## Carry the brand through the interaction

- Fill the available page beneath any host toolbar. Place an authentic setting under a brand-coloured gradient, a prominent genuine mark and short title on the left, and a transparent subject on the right. For an airline, use a hub setting, the correct wordmark and an aircraft. Check proportions, usage rights, attribution and transparent edges. Omit unsupported artwork.
- Place the one-click appearance switch at the upper right. Use the same switch on every destination. Centre **Choose a stakeholder** above the pieces. Reserve the bottom edge for a concise scope and unobtrusive credits.
- For the puzzle, lay four pieces together in shallow perspective, with irregular matching tabs, small seams, bevelled thickness and soft shadows. Use two interlocking rows in portrait and one row of four in short landscape when space permits. Re-cut the edges for that layout. Keep labels clear of every joint.
- On a folded puzzle front, put only a short role name. Build folded corners from overlapping planes with a lit edge, crease, underside and cast shadow. Use the dashboard's own surface, ink, accent and deep brand colour in both modes. Keep pictograms, gold trim, photos, dashboard thumbnails and miniature charts off the puzzle pieces.
- Use a visibly different reverse with a darker field, fading geometric pattern and one readable decision statement. The complete piece lifts and flips on hover or keyboard focus. Move both faces and every edge with it. Only a diffuse shadow should remain. Provide a stable pointer target over the footprint and raised face.
- One click, Enter, Space or tap commits the choice. A quick tap can show the reverse briefly before the piece settles. Start preparing the real destination immediately. Keep the hero visible until the first frame is ready. Slide the two views upward together, then remove the hero. Avoid a new document, spinner, blank frame, second tap or duplicate history entry. With reduced motion, show the reverse on focus without animation and enter immediately.

## Adapt the cards to the assignment

A request for the same design as the football case means the interlocking puzzle by default. When the user asks for different cards, change the outline, front layout and reverse treatment to suit the industry while preserving the motion, controls and role decisions. A colour change alone is insufficient. Use the same silhouette for the front, back, bevels, hit region and projected shadow. Mirror the reverse geometry for its physical turn.

For an airline without a more specific reference, consider four individual boarding passes with rounded ends, paired cut-out notches, a perforation and a detachable-looking stub. Give each pass breathing room. Let the stakeholder name lead on the front and put the decision statement on a contrasting reverse. Use verified context such as a hub code and reporting period if helpful. Avoid fictitious passengers, flight numbers, seat assignments or scannable credentials. Preserve the lift, shadow and flip and coordinate the handoff with the aircraft.

When the user supplies a new visual reference, follow its silhouette, composition and finish. For the airline business-card treatment, use separate cards with a top notch, a folded lower-left corner, two blue diamonds and a tightly cropped monochrome photograph on the right. Keep the role name legible on the left. On the reverse, use a navy diamond quilting pattern with metallic silver highlights and a clear decision statement. Source permitted photography and carry these details into both modes. Keep the dashboard itself off both faces. For the current airline case with available photography, use `format="business"`. Each role accepts `photo`, a local image URL, plus optional `crop` for CSS object position and `photoStyle` for a closer crop. Check every photo at narrow and wide sizes.

~~~jsx
const airlineRoles = roles.map(item => ({
  ...item, photo: media.photos[item.role],
  crop: media.crops?.[item.role] || 'center',
  photoStyle: media.photoStyles?.[item.role]
}))

<StakeholderEntrance format="business" flight="right"
  roles={airlineRoles} menu={menu} onEnter={enter}
  brand={report.brand} title="Departure review"
  context={report.hub} period={report.period} credits={report.credits}
  logo={media.mark} background={media.sky} subject={media.aircraft}>
  {!menu && <Workspace view={view} onHome={home}/>}
</StakeholderEntrance>
~~~

Use a position such as `'65% 35%'` or apply a crop such as `{transform:'scale(1.3)',transformOrigin:'65% 35%'}`. The card supplies the monochrome treatment. Adapt the diamond colours with `--sa-ice`, `--sa-highlight` and `--sa-corner`.

## Give the subject motion that suits the industry

For an airline, let the aircraft fly into position on first open and on **every** return to the chooser. Use a separate transparent aircraft layer above the sky and behind the text. Enter from the tail side on a shallow climb, ease into the resting position and stop. On selection, continue forward from the current pose and climb off the opposite edge while the chosen piece settles and the dashboard slides up. Keep the controls usable throughout. Leave the logo, background and typography in place until the scene moves.

Use `format="boarding"` to switch the template from the puzzle to independent passes. The stub shows context and period by default, or a short `stub` string per role. Use `--sa-ticket-trim` for the accent on the ticket edge.

On a cold start, keep only the aircraft hidden until its image has decoded and two animation frames have settled. Then begin the flight from outside the viewport. Keep the chooser interactive while preparing the image. Cancel any pending arrival if a selection happens first.

The template supports `flight="right"` for a right-facing aircraft or `flight="left"` for a left-facing one. Omit the prop for a stationary subject. Use the original orientation so lettering stays correct. Measure travel from the actual rendered bounds, scale it for phones and keep the exit inside the handoff. If selection interrupts arrival, sample the in-flight transform before cancelling it. Cancel abandoned animations and timers. Skip flight when reduced motion is requested. For a different industry, choose a relevant movement only when it supports the subject.

## Reuse the web implementation

Copy [chooser](../assets/chooser/) and [controls](../assets/controls/) as siblings into the editable React source. The entrance includes the default puzzle and the optional boarding-pass and business-card layouts with shared motion. The host supplies data, media, navigation, measurements and credits. Mount one entrance per document and keep it mounted across role changes. The example uses a retail case. Replace the sample descriptions, media and page component with project-specific inputs.

~~~jsx
import {StakeholderEntrance} from './chooser/StakeholderEntrance.jsx'

const roles = [
  {role:'board', name:'Board review', question:'Largest gaps against plan'},
  {role:'management', name:'Regional leads', question:'Regional priorities'},
  {role:'analysts', name:'Store analysts', question:'Cases for review'},
  {role:'full', name:'Full dashboard', question:'Store comparisons'}
]

function Review({view, enter, home, media, report, palette}) {
  const menu = view.section === 'stakeholders'
  return <StakeholderEntrance
    menu={menu} onEnter={enter} roles={roles}
    brand={report.brand} title="Margin review" context={report.region}
    period={report.period} caption={report.scope} credits={report.credits}
    logo={media.mark} background={media.setting} subject={media.cutout}
    style={palette}>
    {!menu && <Workspace view={view} onHome={home}/>}
  </StakeholderEntrance>
}
~~~

- Pass exactly four entries with distinct stable role keys in the order shown. Start with two short words per name and a short statement of about five words. The second piece allows a longer first word. Inspect the result with the actual typeface. Adapt the geometry if a different role count is needed.
- Supply local asset URLs or imports. Tune the mark's width and position in `.sx-brand` for a wide wordmark. Set solid CSS colours via `--sa-brand`, `--sa-deep`, `--sa-fold`, `--sa-ink` and `--sa-accent` as needed. Use `--sa-display` and `--sa-font` for type. Never supply gradients to SVG colour stops. Follow the [appearance integration](rounded-controls.md) or pass a host control as `appearance`. Keep the host toolbar and source controls intact.
- In a full-width document the motion needs no offsets. In a narrower host, match the departing hero to its original bounds. Use `--sa-cover-width` for its width and `--sa-inset` for any new top padding. Set `--sa-host-top` on a shared ancestor for the fixed header height so both views travel the same distance. Measure again at mobile widths.
- Have `onEnter(role)` change the parent view synchronously. Render the selected navigation and first page as children. The component waits for a paint and gives leading images a bounded decode window while the piece settles. Prepare slow data in advance when possible. Keep the first view meaningful if an image is unavailable.
- Use the host's supported navigation. Push one history entry when entering a role from the chooser. Replace the current focus for subsequent role, tab and filter changes. Keep an obvious **Back to stakeholders** action and a [rounded role picker](rounded-controls.md) on every page. For a detail opened from a filtered list, provide a named return that restores the selection and scroll position. Never hijack browser Back.
- In a data app that supports exploration, use one workspace with declared filters, focus fields and legacy tab aliases. Enter via `exploreDashboard`, change focus via `setDashboardFocus` and call `returnFromExploration` when available. For a direct entry with no parent history, set focus to the chooser. Honour platform permissions independently of the visible choices.

## Test the delivered journey

1. Follow the [mobile entrance, loading and full-screen checks](mobile.md). Inspect both themes on desktop, at a narrow embedded width and on a phone. Check the mark, artwork, joints, open menus, text contrast and every reverse. Toggle appearance without resetting context.
2. Hover a piece slowly, move to its raised face, then leave. Check for a duplicate outline, printed remnant, flicker or an accidental neighbouring selection. Test keyboard focus, touch, reduced motion and a rapid return during entry.
3. Enter each role from a fresh page. Watch the first frame, the midpoint and the settled view. Confirm a single document, matching travel, one active view after arrival and no loading flash. For a moving subject, check a cold launch with delayed image decoding, select during arrival, interrupt the exit, return via both Back and the home control and repeat. Check for resets, duplicate subjects, abrupt jumps and unintended replay on a theme change. Repeat offline when delivering a portable copy.
4. Switch roles and tabs, filter, inspect evidence and return. Confirm browser Back reaches the chooser in one step after a chooser entry. Reopen a direct link and check the visible role, scoped results and one-step home action. Reconcile one case through all three levels and the full dashboard.

The component field named `question` carries a short declarative label for compatibility. Avoid questions in all displayed and accessible content.
