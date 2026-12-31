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


def make(target, key, variant=None):
    """Create one editable, independent design sketch and blank evidence sheets."""
    target = target.expanduser().resolve()
    if target == ROOT or ROOT in target.parents:
        raise ValueError("Choose a project directory outside the skill.")
    if target.exists():
        raise ValueError("The destination already exists. Choose a new directory.")
    model = INDEX[key]
    variants = {v["key"]: v["name"] for v in model.get("variants", [])}
    if variant is not None and variant not in variants:
        raise ValueError(f"{key} does not offer the {variant} variant.")
    chosen = variant or next(iter(variants), None)
    title = model["design"] + (f" · {variants[chosen]}" if chosen else "")
    design = ROOT / f"references/template-{key}.md"
    source = (ROOT / "gallery.html").read_text(encoding="utf-8")
    start = source.index('id="templates">') + len('id="templates">')
    end = source.index("</script>", start)
    if json.loads(source[start:end]) != list(INDEX.values()):
        raise ValueError("The gallery and template records differ. Check the installed version.")
    chunk = json.dumps([model], ensure_ascii=False, indent=2).replace("<", "\\u003c")
    sketch = source[:start] + "\n" + chunk + "\n" + source[end:]
    if chosen:
        sketch = sketch.replace('<html lang="en">', f'<html lang="en" data-initial="{chosen}">', 1)
    worksheets = [ROOT / "assets/decision-brief.csv", *sorted((ROOT / "assets/worksheets").glob("*.csv"))]
    pages = {design.name: "design.md"}
    local = {"../gallery.html#" + key: "sketch.html"}
    for art in variants:
        fragment = f"#{key}/{art}"
        local["../gallery.html" + fragment] = "sketch.html" + fragment
    if key == "ford":
        pages.update({"ford-verification.md": "ford-verification.md", "release.md": "release.md"})
        local["../scripts/verify_campaigns.py"] = "scripts/verify_campaigns.py"
        for sheet in worksheets:
            local["../" + sheet.relative_to(ROOT).as_posix()] = "evidence/" + sheet.name
    if key == "ryman":
        pages.update({f"{name}.md": f"{name}.md" for name in ("dashboard", "visual-analysis", "mobile", "release")})
        local["../scripts/verify_resorts.py"] = "scripts/verify_resorts.py"
        for sheet in worksheets:
            local["../" + sheet.relative_to(ROOT).as_posix()] = "evidence/" + sheet.name
    local.update(pages)

    # Keep copied evidence and guides portable, including heading fragments.
    def rebase(match):
        href = match[1]
        if href.startswith(("http://", "https://", "#")):
            return match[0]
        if href in local:
            return "](" + local[href] + ")"
        ref, sep, fragment = href.partition("#")
        if ref in local:
            return "](" + local[ref] + sep + fragment + ")"
        return "](" + urljoin(UPSTREAM + "references/", href) + ")"

    guides = {name: re.sub(r"\]\(([^ )]+)\)", rebase, (design.parent / filename).read_text(encoding="utf-8"))
              for filename, name in pages.items()}
    extra = ""
    if key == "ford":
        verifier = (ROOT / "scripts/verify_campaigns.py").read_text(encoding="utf-8")
        extra = """## Campaign checks

Use the [verification guide](ford-verification.md) and [offline checker](scripts/verify_campaigns.py).
Reconcile campaign IDs, component rows and potential units. Test a narrow selection and a missing notice.
Run the synthetic check before introducing project data.

```text
python scripts/verify_campaigns.py --self-test
```

"""
    if key == "ryman":
        extra = """## Annual resort checks

Try `python scripts/verify_resorts.py --self-test`. For your own data prepare one row per resort and year with `resort,year,revenue,expenses` in consistent units. Run `python scripts/verify_resorts.py curated/annual.csv`. Check the property list against the source before comparing totals. Blank changes mean there is no preceding year or the base for a percentage change is nonpositive.

"""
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
    for name, notes in guides.items():
        save(target / name, notes)
    if key == "ford":
        (target / "scripts").mkdir()
        save(target / "scripts/verify_campaigns.py", verifier)
    if key == "ryman":
        (target / "scripts").mkdir()
        save(target / "scripts/verify_resorts.py", (ROOT / "scripts/verify_resorts.py").read_text(encoding="utf-8"))
    save(target / ".gitignore", "/raw/\n/staging/\n/curated/\n/evidence/\n/review/\n/deliverables/\n.env*\n*.key\n*.pem\n*.ipynb_checkpoints/\n__pycache__/")
    save(target / "PROJECT.md", f"""# {title} working project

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
6. Build a separate dashboard from verified data. Check every role, mobile layout, export and report using [acceptance tests](evidence/acceptance.csv). Keep the synthetic sketch separate. When the evidence changes, revisit the cause, competing explanation and recommendation. Refresh the PDF and text editions, replace embedded copies and test each packaged download.
7. Save review notes in `review/`. Complete the [decision record](evidence/decision-log.csv). Put only authorised files in `deliverables/` and verify access, ownership, monitoring and rollback.

{extra}## Handover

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
    parser.add_argument("--variant", help="Initial Cleveland treatment, mesh (default) or lens.")
    parser.add_argument("--list", action="store_true", help="Show all template keys and variants.")
    args = parser.parse_args()
    if args.list:
        for key, model in INDEX.items():
            options = ", ".join(v["key"] for v in model.get("variants", []))
            label = model["study"] + (f" ({options})" if options else "")
            print(f"{key:10s} {label}  |  {model['decision']}")
        return
    if not args.project or not args.template:
        parser.error("Provide a new project path and --template, or use --list.")
    try:
        print(make(args.project, args.template, args.variant))
    except (OSError, ValueError) as err:
        parser.error(str(err))


if __name__ == "__main__":
    main()
