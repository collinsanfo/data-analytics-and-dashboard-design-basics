# Data Analytics and Dashboard Design Basics

A reusable analyst skill by **Collins Anfo**. Start with a stakeholder decision, work through the evidence and deliver an interactive dashboard, a decision paper and a reproducible handover.

[Choose a template](TEMPLATES.md) · [Read the skill](SKILL.md) · [Run the practice case](examples/returns/README.md) · [Download ZIP](https://github.com/collinsanfo/data-analytics-and-dashboard-design-basics/archive/refs/heads/main.zip)

[![Thirteen dashboard studies, including Ryman, Ford and two Cleveland Clinic views.](assets/templates.png)](TEMPLATES.md)

## Try it in a minute

1. Download and extract the ZIP. Open **`gallery.html`** in a browser. The gallery runs offline. Choose any of the thirteen studies, change the sample, toggle the theme or copy a project brief. [Cleveland Clinic](references/template-cleveland.md) offers Breathing Mesh and Peer Lens for the same decision.
2. Open the selected [design guide](TEMPLATES.md). Each one explains what the stakeholder can decide, how the visual works, which comparisons need evidence and what to test.
3. Start with the guide and the [worksheets](assets/worksheets/) directly, or use the skill with an assistant. The Python utilities require Python 3.10 or later and use only the standard library.

The sketches use synthetic numbers and original illustrations. They demonstrate the designs without distributing the original companies’ datasets, production dashboards or brand assets. The written guides include historical worked values. Check the source, scope and period before using any figure for a new decision.

## Install as a skill

Place the extracted folder under your agent’s skills directory. Name the folder `data-analytics-and-dashboard-design-basics` with `SKILL.md` at its root. For a standard Codex setup, clone from a terminal or use the extracted folder.

**Windows PowerShell**

```powershell
git clone https://github.com/collinsanfo/data-analytics-and-dashboard-design-basics.git "$HOME\.codex\skills\data-analytics-and-dashboard-design-basics"
```

**macOS or Linux**

```sh
git clone https://github.com/collinsanfo/data-analytics-and-dashboard-design-basics.git "$HOME/.codex/skills/data-analytics-and-dashboard-design-basics"
```

Start a new session and invoke the skill. With other tools, use [SKILL.md](SKILL.md) as the entry point, keeping the relative folders together.

> $data-analytics-and-dashboard-design-basics I manage a distribution centre. Write only the stakeholder brief for deciding whether to add a late shift. Define the baseline and the data that could change the decision.

> $data-analytics-and-dashboard-design-basics Use the Walmart design for my inventory files. Compare seasonal rules using the data available at each cutoff. Build the first working version locally, verify every role and prepare the decision paper. Keep it private.

> $data-analytics-and-dashboard-design-basics Audit an existing report. Trace its top three claims to the source records, inspect filters and exports, and list defects by impact with a retest for each.

## Create an independent project

Run these commands from the extracted repository. On Windows, `py` can replace `python` if that is how Python is installed. Choose a new project directory outside the skill.

```sh
python scripts/start_project.py --list
python scripts/start_project.py ../funding-review --template vault
python scripts/start_project.py ../peer-review --template cleveland --variant lens
python scripts/start_project.py ../recall-review --template ford
python scripts/verify_campaigns.py --self-test
```

The generator creates `PROJECT.md`, the selected `design.md`, a working `sketch.html`, eight blank CSV worksheets and separate folders for raw, staged, curated, analysis, review and delivery files. It refuses to overwrite an existing directory. The generated sketch is an initial design reference. Connect the verified analysis and test a separate working dashboard before deployment.

## Seven stages of a professional analysis

| Stage | Work to do | Evidence to keep |
|---|---|---|
| 1 · Define | Identify the owner, decision, alternatives, constraints, timing and cost of a wrong choice. | [Stakeholder brief](assets/decision-brief.csv), [management questions](references/management-questions.md) and [role requirements](references/stakeholder-views.md) |
| 2 · Source | Verify permission, population, grain, key, time basis, coverage and revisions. | [Source register](assets/worksheets/source-register.csv), [dictionary](assets/worksheets/data-dictionary.csv) and [metric contracts](assets/worksheets/metric-contract.csv) |
| 3 · Prepare | Check duplicates, joins, exclusions, missingness and control totals. Keep an audit trail. | [Engineering and SQLite checks](references/data-engineering.md), [quality log](assets/worksheets/quality-log.csv) and [reconciliation](assets/worksheets/reconciliation.csv) |
| 4 · Analyse | Quantify movements, identify contributors and compare like populations. | [Methods and numerical checks](references/analysis-methods.md) |
| 5 · Challenge | Test explanations, uncertainty, sample design, scenarios and out-of-sample performance. | [Decision testing](references/decision-testing.md), [worked decisions](references/worked-decisions.md) and [overlap example](references/chelsea-example.md) |
| 6 · Design | Match the chart to the decision. Test role views, keyboard use, mobile, exports and every PDF page. | [Chart selection](references/visual-analysis.md), [dashboard review](references/dashboard.md) and [acceptance tests](assets/worksheets/acceptance.csv) |
| 7 · Act | Recommend an action, assign ownership, verify access and define the follow-up and rollback conditions. | [Decision paper](references/decision-papers.md), [decision log](assets/worksheets/decision-log.csv) and [release guide](references/release.md) |

Use only the stages needed for the request. The [full procedure](SKILL.md) gives exit checks for each stage and routes to the relevant files.

## Work through a decision that changes

A small synthetic retailer sees 30-day unit returns rise from **12.5% to 20%**. Shorten the window to 14 days and the rate falls from **12.5% to 10%**. See which records explain the reversal, how category mix affects the result and why the operations lead needs more evidence before changing policy.

```sh
python examples/returns/run.py
python -B examples/returns/test_run.py -v
python -B scripts/check_skill.py
```

[Read the decision note](examples/returns/README.md) and inspect the [row audit](examples/returns/generated/row_audit.csv). In a second exercise, run the [SQLite daily close](references/data-engineering.md#fixture) to see how joining item rows directly can turn $60 into $90. The worksheet examples use separate decision IDs. Use the generator for blank forms.

## Build the interface

Choose from the [thirteen studies](TEMPLATES.md), then read [role entrances](references/role-entrance.md), [tactile motion](references/tactile-interactions.md), [rounded controls](references/rounded-controls.md), [mobile layouts](references/mobile.md) and [plain-language findings](references/explain-results.md). The [portfolio guide](references/portfolio.md) covers offline and embedded delivery.

The [Poolside to Banquet recipe](references/template-ryman.md) connects an annual operating statement to individual resort quarters. Open the [Ryman sketch](gallery.html#ryman) or create a project with `python scripts/start_project.py ../resorts --template ryman`. The [resort checker](scripts/verify_resorts.py) catches duplicate rows, inconsistent populations, missing baselines and an easy mistake in hotel reporting, averaging margins across properties of different sizes.

The [Ford After Dark recipe](references/template-ford.md) covers a reversible entrance, four stakeholder views and a campaign reader. Try the [Ford sketch](gallery.html#ford), then follow the [independent verification walkthrough](references/ford-verification.md). The Ford starter includes a Python checker for campaign totals, row multiplication, same-row filters, ranked exclusions and annual exports. Its synthetic self-test runs offline. Supply your own authorised CSVs to check actual results.

The [Cleveland Clinic recipe](references/template-cleveland.md) explains how four role views share verified measures across two visual treatments. Compare [ten analyses](references/template-cleveland.md#ten-analyses), reproduce a ranking reversal and [revise the decision paper](references/decision-papers.md#refresh-a-published-analysis) when the evidence changes. Choose `--variant mesh` (default) or `--variant lens` for the first sketch. Both are available in the generated project.

The [optional React controls](assets/controls/) and [entrance components](assets/chooser/) are for hosts that support JSX, JSON, CSS, React, React DOM and Material Web. They need a compatible build environment. The HTML gallery and Python examples run independently. Keep the [third-party notices](assets/controls/notices.json) with the relevant components and Material Symbols.

## Find practice data responsibly

The [industry menu](references/industries.md) offers 50 project ideas. The [historical catalogue](references/sources.csv) contains those leads, ten organisation leads and one Google event-count example. Its filenames, row counts, dates, terms and hashes describe prior research. The underlying archives and queries are outside this repository. Check current access, licence terms, versions and measurement limits before using or distributing any data.

## Reuse

You may use and adapt the original design templates, sketches, worksheets and synthetic practice examples in your own projects. Use your own authorised data and artwork. Third-party components, symbols, organisation names, marks and external sources retain their respective terms. The case studies are independent educational examples.
