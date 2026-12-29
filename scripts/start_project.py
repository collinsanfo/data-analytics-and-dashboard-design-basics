"""Create a fresh analyst workspace. Standard library only, no network requests."""
import argparse
import csv
import json
from pathlib import Path
import re
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
UPSTREAM = "https://github.com/collinsanfo/data-analytics-and-dashboard-design-basics/blob/main/"
INDEX = {x["key"]: x for x in json.loads((ROOT / "assets/templates.json").read_text(encoding="utf-8"))}


def save(path, text):
    with path.open("x", encoding="utf-8", newline="\n") as f:
        f.write(text.rstrip() + "\n")


def make(target, key):
    """Create one editable, independent design sketch and blank evidence sheets."""
    target = target.expanduser().resolve()
    if target == ROOT or ROOT in target.parents:
        raise ValueError("Choose a project directory outside the skill.")
    if target.exists():
        raise ValueError("The destination already exists. Choose a new directory.")
    model = INDEX[key]
    design = ROOT / f"references/template-{key}.md"
    source = (ROOT / "gallery.html").read_text(encoding="utf-8")
    start = source.index('id="templates">') + len('id="templates">')
    end = source.index("</script>", start)
    if json.loads(source[start:end]) != list(INDEX.values()):
        raise ValueError("The gallery and template records differ. Check the installed version.")
    chunk = json.dumps([model], ensure_ascii=False, indent=2).replace("<", "\\u003c")
    sketch = source[:start] + "\n" + chunk + "\n" + source[end:]
    notes = design.read_text(encoding="utf-8")
    notes = notes.replace("../gallery.html#" + key, "sketch.html")
    # Keep optional background reading reachable without copying the full skill.
    def rebase(match):
        href = match[1]
        if href.startswith(("http://", "https://", "#")) or href == "sketch.html":
            return match[0]
        return "](" + urljoin(UPSTREAM + "references/", href) + ")"

    notes = re.sub(r"\]\(([^ )]+)\)", rebase, notes)
    worksheets = [ROOT / "assets/decision-brief.csv", *sorted((ROOT / "assets/worksheets").glob("*.csv"))]
    headers = {}
    for src in worksheets:
        with src.open(encoding="utf-8-sig", newline="") as f:
            headers[src.name] = next(csv.reader(f))

    target.mkdir(parents=True, exist_ok=False)
    for folder in ("evidence", "raw", "staging", "curated", "analysis", "review", "deliverables"):
        (target / folder).mkdir()
    for name, fields in headers.items():
        with (target / "evidence" / name).open("x", encoding="utf-8", newline="") as f:
            csv.writer(f).writerow(fields)
    save(target / "sketch.html", sketch)
    save(target / "design.md", notes)
    save(target / ".gitignore", "/raw/\n/staging/\n/curated/\n/evidence/\n/review/\n/deliverables/\n.env*\n*.key\n*.pem\n*.ipynb_checkpoints/\n__pycache__/")
    save(target / "PROJECT.md", f"""# {model['design']} working project

**Status** · Planning. The [sketch](sketch.html) uses synthetic values. The [design guide](design.md) describes the reference study. Neither supplies evidence for the new project.

## Decision

{model['decision']}

- Decision ID and accountable role —
- Alternatives, deadline and practical threshold —
- Proposed roles to adapt — {', '.join(model['roles'])}
- Approved audience and restrictions —
- Measures and comparison window —

## Work plan

1. Complete [the brief](evidence/decision-brief.csv). Assign decision IDs before changing fields.
2. Fill the source register, data dictionary and metric contracts in `evidence/`. Test this proposed row definition — {model['grain']}.
3. Keep permissible source snapshots unchanged in `raw/`. Transform into `staging/` and `curated/`. Record anomalies and control totals. {model['check']}
4. Save reproducible code and environment details under `analysis/`. Compare groups, periods and missing observations.
5. Test alternatives. {model['warning']} Record a condition that would change the recommendation.
6. Build a separate dashboard from verified data. Check every role, mobile layout, export and report using [acceptance tests](evidence/acceptance.csv). Keep the synthetic sketch separate.
7. Save review notes in `review/`. Complete the [decision record](evidence/decision-log.csv). Put only authorised files in `deliverables/` and verify access, ownership, monitoring and rollback.

## Handover

- Snapshot, source version and permissions —
- Rebuild command, dependencies and controls —
- Open issues and scope affected —
- Decision, review date and accountable owner —
- Verified delivery location and release status —

The ignore file is a precaution. Review all files and access settings before sharing.
""")
    return target


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", nargs="?", type=Path)
    parser.add_argument("--template", choices=list(INDEX))
    parser.add_argument("--list", action="store_true", help="Show the ten template keys.")
    args = parser.parse_args()
    if args.list:
        for key, model in INDEX.items():
            print(f"{key:10s} {model['study']}  |  {model['decision']}")
        return
    if not args.project or not args.template:
        parser.error("Provide a new project path and --template, or use --list.")
    try:
        print(make(args.project, args.template))
    except (OSError, ValueError) as err:
        parser.error(str(err))


if __name__ == "__main__":
    main()
