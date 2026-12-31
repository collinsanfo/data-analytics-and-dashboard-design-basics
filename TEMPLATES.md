# Choose a dashboard

![Thirteen studies with fourteen visual sketches, including Ryman and both Cleveland views.](assets/templates.png)

Start with the comparison a stakeholder needs to make. Every design has a guide, a working miniature, a project key and acceptance checks. Use [the gallery](gallery.html) after downloading the project. GitHub displays HTML source in its file viewer.

| Key and design guide | Choose it when… | The comparison that matters |
|---|---|---|
| [`chelsea` · Chelsea](references/template-chelsea.md) | Different incidents may describe the same lost points. | Reconcile the standings, then drill from a season to a fixture. Count an event once in each relevant view and reconcile overlaps. |
| [`airline` · British Airways](references/template-airline.md) | Teams serve routes of different sizes. | Use common destinations and a fixed exposure mix. Put exclusions beside the benchmark. |
| [`grid` · NESO](references/template-grid.md) | The highest reading and fastest change could happen at different times. | Replay contiguous intervals and show events missed by each inspection window. |
| [`terminal` · ADM](references/template-terminal.md) | Several exclusive components make up a balance. | Link measured fill levels to a selected period, then trace the movement into the accounts. |
| [`campus` · Stony Brook](references/template-campus.md) | A fall in demand might be a renamed or unavailable service. | Map persistent changes across stable units, then review exceptions before reducing capacity. |
| [`checkout` · Google Merchandise Store](references/template-checkout.md) | A conversion gap could reflect broken event order. | Compare two completion definitions on the same eligible sessions and inspect example paths. |
| [`united` · Manchester United](references/template-united.md) | Costs and revenue can move independently. | Reconcile the revisions and recurring cost base before animating the share under two assumptions. |
| [`london` · Airbnb London](references/template-london.md) | Budget fit and coverage vary by location. | Compare distributions, matched samples and missing-price bounds. |
| [`walmart` · Walmart](references/template-walmart.md) | A seasonal close needs a planning rule. | Compare several rules from the same historical cutoffs, measure misses and test sensitivity. |
| [`vault` · JPMorgan Chase](references/template-vault.md) | Aggregate growth can hide opposite changes within groups. | Reconcile two classifications, separate within-market and mix effects, and test a fixed-total scenario. |
| [`cleveland` · Cleveland Clinic](references/template-cleveland.md) | The busiest service and the largest adjusted gap point to different priorities. | Compare counts, rates and matched peers. Choose [Breathing Mesh](gallery.html#cleveland/mesh) for a clinical cohort or [Peer Lens](gallery.html#cleveland/lens) for a benchmark investigation. |
| [`ford` · Ford After Dark](references/template-ford.md) | One event appears across products and one large event can dominate a period. | Separate intake from potential exposure. Remove a ranked set, inspect the remainder and [check it through the exported files](references/ford-verification.md). |
| [`ryman` · Poolside to Banquet](references/template-ryman.md) | Growth across multiple properties hides a change in profitability. | Reconcile revenue and costs, switch to comparable property quarters and check sensitivity to a one-off credit. |

## Resolve close choices

- **Ryman or London.** Choose Ryman for hotel operating statements and changes in room economics across time. London covers listing prices and data gaps within a market snapshot.
- **Ford or Chelsea.** Choose Ford when one filing has many product rows and repeated exposure. Choose Chelsea when multiple incidents can explain one fixture outcome.

- **ADM or Walmart.** Use ADM for what a reported amount contains. Use Walmart to estimate a future close and quantify the historical errors of that method.
- **Manchester United or JPMorgan Chase.** Use United when numerator and denominator move separately. Use the vault when composition changes the weighted average.
- **Chelsea or Google.** Chelsea fits overlapping incidents around a final result. Google fits an ordered journey with mutually exclusive end states.
- **British Airways or London.** The aircraft suits a network comparison with unequal volumes. Paper doors suit local distributions and budget limits.
- **NESO or Stony Brook.** Choose the grid for short, time-sensitive events. Choose the campus for changes across persistent entities with service constraints.
- **Stony Brook or Cleveland Clinic.** Use the campus to follow persistent units through time. Use Cleveland to explain disagreements between workload and adjusted outcomes over a common window.

The [compact instrument](references/tactile-interactions.md#adapt-the-compact-instrument) supplies a dial and measured wells when a full scene would distract. It is a component shared across designs.

## Make a choice operational

1. Open `gallery.html`. Pick a study, change P1–P4 and switch the theme. Cleveland uses four illustrative cohorts A–D in one window. Switch between Breathing Mesh and Peer Lens to keep the same cohort in view. Only the displayed metric and its marked fill or gauge encode the selected value. Scenic objects, colours, buildings and vehicle counts are illustrative.
2. Select **Copy brief** for a text-only start with an assistant. Replace the organisation, decision and data placeholders. Alternatively, create a project from a terminal.

   `python scripts/start_project.py ../funding-review --template vault`

   For Ryman, use `python scripts/start_project.py ../resorts --template ryman`. Compare the pooled margin with the individual properties, then run `python scripts/verify_resorts.py --self-test` in the new project.

   For Ford, use `python scripts/start_project.py ../recall-review --template ford`. Try the concentration and review controls in the sketch, then run `python scripts/verify_campaigns.py --self-test` in the project.

   For Cleveland, use `python scripts/start_project.py ../outcomes --template cleveland --variant mesh` or change the last argument to `lens`. Both designs remain selectable in the sketch.

3. Open `PROJECT.md` in the new directory. Its `sketch.html` is a self-contained, editable visual study. The JSON block with ID `templates` contains the synthetic values. The demo supports four nonnegative values on a common positive maximum. Replace the scale, labels, units and mark design together for another measurement. Negative figures need a diverging scale.
4. Use the blank files in `evidence/` for the real study. Keep the synthetic sketch separate from the verified dashboard. The design recipe covers the complete role journey, evidence and tests. Build the production version using the selected data and authorised assets.
5. Check the original comparison, one drill-down, one exception, both themes, motion settings and an export. Record what you tested. Separate the analysis from any unverified operational recommendation.

## Adapt the visual without copying a brand

For a hospital, the campus can become care units. Replace registration counts with an agreed patient-flow denominator. Protect clinically essential low-volume units and keep identifiable details restricted. For a distribution centre, the grid can become a sequence of receiving intervals. Compare queue size with the rate at which it grows, and verify gaps in the scan log. In both cases the transferable element is the analytical relationship.

Keep artwork purposeful, obtain the necessary rights, and make the result understandable with motion disabled. The original cases are independent studies. The thirteen study templates share fourteen sketches with original shapes and illustrative numbers. No endorsement is implied.
