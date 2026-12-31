"""Verify the bundled skill, starter CLI and teaching case offline with Python 3.10+."""

import csv
import json
import math
import re
import shutil
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
STARTER = ROOT / "scripts/start_project.py"
CASE = ROOT / "examples/returns"
KEYS = set("chelsea airline grid terminal campus checkout united london walmart vault cleveland ford ryman".split())
SHEETS = {
    "decision-brief": "decision_id",
    "acceptance": "test_id",
    "data-dictionary": "table_name field_name",
    "decision-log": "entry_id",
    "metric-contract": "metric_id version",
    "quality-log": "run_id snapshot_id check_id",
    "reconciliation": "run_id snapshot_id metric_id version start_inclusive_utc end_exclusive_utc slice",
    "source-register": "source_id snapshot_id",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return path.read_text(encoding="utf-8-sig")


def models_in(path):
    pattern = r'<script\b[^>]*\bid="templates"[^>]*>(.*?)</script>'
    parts = re.findall(pattern, read(path), re.DOTALL)
    require(len(parts) == 1, f"Expected one template data block in {path}")
    return json.loads(parts[0])


def check_gallery():
    models = json.loads(read(ROOT / "assets/templates.json"))
    require(len(models) == len(KEYS) and {m["key"] for m in models} == KEYS, "Unexpected template keys")
    require(models[11]["key"] == "ford", "Ford must be template 12")
    require(models[12]["key"] == "ryman", "Ryman must be template 13")
    require(models == models_in(ROOT / "gallery.html"), "Gallery data differs from assets/templates.json")
    indexes = {name: read(ROOT / name) for name in ("SKILL.md", "TEMPLATES.md")}
    for model in models:
        key = model["key"]
        fields = "study design category decision grain measure unit check warning".split()
        require(all(model[f].strip() for f in fields), f"Empty text in {key}")
        roles = model["roles"]
        require(len(roles) == len(set(roles)) == 4 and all(r.strip() for r in roles),
                f"Invalid roles in {key}")
        require(all(re.fullmatch(r"#[a-fA-F0-9]{6}", model[f]) for f in ("ink", "tint")),
                f"Invalid gallery colours in {key}")
        require(model["format"] in {"amount", "percent", "currency", "points", "count", "ratio"},
                f"Unknown number format in {key}")
        if key == "cleveland":
            require([(v["key"], v["name"]) for v in model["variants"]] ==
                    [("mesh", "Breathing Mesh"), ("lens", "Peer Lens")], "Cleveland variants differ")
            for v in model["variants"]:
                require(all(re.fullmatch(r"#[a-fA-F0-9]{6}", v[f]) for f in ("ink", "tint")),
                        "Invalid Cleveland variant colours")
            require(model["format"] == "ratio" and model["max"] > 1 and 1 in model["values"],
                    "Cleveland gauge reference or equality test missing")
        require(f"case '{key}':" in read(ROOT / "gallery.html"), f"Missing illustration for {key}")
        values, limit = model["values"], model["max"]
        require(len(values) == 4 and math.isfinite(limit) and limit > 0
                and all(0 <= n <= limit for n in values), f"Invalid values in {key}")
        if key == "ford":
            samples = model["samples"]
            require(len(samples) == 4 and model["format"] == "percent" and limit == 100,
                    "Ford needs four periods on a percentage scale")
            for i, sample in enumerate(samples):
                units, signals = sample["units"], sample["signals"]
                require(len(units) == len(signals) == 6 and all(type(u) is int and u > 0 for u in units),
                        f"Expected six synthetic campaigns for Ford P{i + 1}")
                require(units == sorted(units, reverse=True) and values[i] * sum(units) == 100 * units[0],
                        f"Ford largest share does not reconcile for P{i + 1}")
                require(set(signals) <= {"none", "phrase", "additional"},
                        f"Unexpected Ford review signal for P{i + 1}")
            require({s for row in samples for s in row["signals"]} == {"none", "phrase", "additional"},
                    "Ford must demonstrate all three review outcomes")
        if key == "ryman":
            require(len(model["samples"]) == 4 and model["format"] == "percent", "Missing resort periods")
            for sample, value in zip(model["samples"], values):
                sales, income = sample["revenue"], sample["income"]
                require(len(sales) == len(income) == 2 and min(sales) > 0, "Invalid property inputs")
                require(math.isclose(100 * sum(income) / sum(sales), value), "Combined margin mismatch")
        recipe = f"references/template-{key}.md"
        for name, index in indexes.items():
            require(f"]({recipe})" in index, f"{name} lacks a link to {recipe}")
        require(f"](../gallery.html#{key})" in read(ROOT / recipe), f"Missing gallery link in {recipe}")
    return models


def table(path, keys="", *, duplicate=None):
    """Validate shape and composite keys. Two raw fixture files each repeat one ID."""
    with path.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.reader(stream, strict=True)
        header = next(reader, [])
        require(header and all(x and x.strip() == x for x in header) and len(header) == len(set(header)),
                f"Missing or duplicate headers in {path}")
        fields = keys.split()
        require(set(fields) <= set(header), f"Missing key columns {keys} in {path}")
        rows, seen = [], {}
        for number, cells in enumerate(reader, 2):
            require(len(cells) == len(header), f"{path} row {number} has {len(cells)} fields")
            row = dict(zip(header, cells))
            key = tuple(row[f].strip() for f in fields)
            require(all(key), f"Blank key in {path} row {number}")
            if key and key in seen:
                require(key == (duplicate,) and seen[key] == row, f"Duplicate {key} in {path}")
                duplicate = None
            if key:
                seen[key] = row
            rows.append(row)
        require(duplicate is None, f"Missing intentional duplicate {duplicate} in {path}")
        return header, rows


def check_sheets():
    headers, sheets = {}, {}
    for name, keys in SHEETS.items():
        base = ROOT / "assets" if name == "decision-brief" else ROOT / "assets/worksheets"
        path = base / f"{name}.csv"
        headers[path.name], sheets[name] = table(path, keys)
        require(sheets[name], f"Missing worked rows in {path}")
    briefs = {r["decision_id"] for r in sheets["decision-brief"]}
    tests = {r["test_id"]: r["decision_id"] for r in sheets["acceptance"]}
    for name in ("acceptance", "decision-log", "metric-contract"):
        for row in sheets[name]:
            require(row["decision_id"] in briefs, f"Unknown decision in {name} {row['decision_id']}")
    for row in sheets["acceptance"]:
        prior = row["retest_of"]
        if prior:
            require(prior != row["test_id"] and tests.get(prior) == row["decision_id"],
                    f"Invalid retest link for {row['test_id']}")
    for row in sheets["decision-log"]:
        for test in row["test_ids"].split("|"):
            require(tests.get(test) == row["decision_id"], f"Wrong test {test} for {row['entry_id']}")
    sources = {r["source_id"] for r in sheets["source-register"]}
    metrics = {(r["metric_id"], r["version"]) for r in sheets["metric-contract"]}
    for row in sheets["metric-contract"]:
        require({row["source_id"], row["control_source_id"]} <= sources,
                f"Unknown source for {row['metric_id']}")
    for row in sheets["reconciliation"]:
        require((row["metric_id"], row["version"]) in metrics, "Unknown reconciliation metric")
    _, catalogue = table(ROOT / "references/sources.csv", "Code")
    expected = {f"{i}{letter}" for i in range(1, 11) for letter in "ABCDE"}
    expected.update(f"C{i}" for i in range(1, 11))
    require({r["Code"] for r in catalogue} == expected | {"G2"}, "Unexpected source catalogue codes")
    return headers


def check_links(root):
    """Check local inline Markdown destinations, excluding code blocks and heading fragments."""
    count = 0
    for doc in root.rglob("*.md"):
        if any(p.startswith(".") or p == "node_modules" for p in doc.relative_to(root).parts):
            continue
        text = re.sub(r"^ *(`{3,}|~{3,}).*?^ *\1\s*$", "", read(doc), flags=re.M | re.S)
        for href in re.findall(r"\]\((<[^>]+>|[^\s)]+)", text):
            url = urlsplit(href.strip("<>"))
            if url.scheme or url.netloc or not url.path:
                continue
            target = (doc.parent / unquote(url.path)).resolve()
            require(target.is_relative_to(root) and target.exists(), f"Broken link in {doc} to {href}")
            count += 1
    return count


def run(script, folder, *args, expected=0):
    result = subprocess.run([sys.executable, "-B", "-X", "utf8", script, *args], cwd=folder,
                            capture_output=True, encoding="utf-8", timeout=30)
    require(result.returncode == expected,
            f"{script.name} {args} exited {result.returncode}\n{result.stdout}{result.stderr}")
    return result


def snapshot(folder):
    return {p.relative_to(folder): p.read_bytes() for p in folder.rglob("*") if p.is_file()}


def check_starters(folder, models, headers):
    listed = run(STARTER, folder, "--list").stdout.splitlines()
    require([line.split()[0] for line in listed] == [m["key"] for m in models], "CLI list differs")
    for model in models:
        key = model["key"]
        project = folder / f"Project {key}"
        args = (project, "--template", key)
        run(STARTER, folder, *args)
        require(models_in(project / "sketch.html") == [model], f"Wrong sketch for {key}")
        require(model["decision"] in read(project / "PROJECT.md"), f"Wrong brief for {key}")
        for i, variant in enumerate(model.get("variants", [])):
            name, art = variant["name"], variant["key"]
            selected = folder / f"{key} {art}"
            run(STARTER, folder, selected, "--template", key, "--variant", art)
            for test in ([project, selected] if i == 0 else [selected]):
                require(name in read(test / "PROJECT.md"), "Variant missing from working brief")
                require(f'data-initial="{art}"' in read(test / "sketch.html"), "Wrong default treatment")
                require(models_in(test / "sketch.html") == [model], "Variant lost shared measures")
                require(f"](sketch.html#{key}/{art})" in read(test / "design.md"), "Missing local variant")
                check_links(test)
        require("](sketch.html)" in read(project / "design.md"), f"Missing sketch link for {key}")
        if key == "ford":
            guide = project / "ford-verification.md"
            verifier = project / "scripts/verify_campaigns.py"
            require("](ford-verification.md)" in read(project / "design.md"), "Ford guide is not local")
            require("](evidence/acceptance.csv)" in read(guide), "Ford acceptance sheet is not local")
            require("](release.md)" in read(guide), "Ford release checks are not local")
            require(read(verifier).strip() == read(ROOT / "scripts/verify_campaigns.py").strip(),
                    "Ford checker differs from the original")
            run(verifier, project, "--self-test")
            for page in [guide, project / "design.md", project / "PROJECT.md"]:
                require(not re.search(r"\]\(https?://[^)]+/(?:ford-verification\.md|verify_campaigns\.py|template-ford\.md)", read(page)),
                        f"Private Ford dependency in {page}")
        if key == "ryman":
            verifier = project / "scripts/verify_resorts.py"
            require(read(verifier).strip() == read(ROOT / "scripts/verify_resorts.py").strip(),
                    "Resort checker differs from the original")
            run(verifier, project, "--self-test")
        check_links(project)
        files = {p.name: p for p in (project / "evidence").glob("*.csv")}
        require(files.keys() == headers.keys(), f"Unexpected evidence sheets for {key}")
        for name, path in files.items():
            require(table(path) == (headers[name], []), f"Expected only the header in {path}")
        with (project / "PROJECT.md").open("a", encoding="utf-8") as notes:
            notes.write("\nLocal edits must survive.\n")
        before = snapshot(project)
        refusal = run(STARTER, folder, *args, expected=2)
        require("already exists" in refusal.stderr and before == snapshot(project),
                f"Existing project was not protected for {key}")
    for key, variant in (("vault", "lens"), ("cleveland", "invalid")):
        path = folder / f"refused {key}"
        run(STARTER, folder, path, "--template", key, "--variant", variant, expected=2)
        require(not path.exists(), "Invalid variant left a project behind")


def check_returns(folder):
    copy = folder / "returns"
    shutil.copytree(CASE, copy, ignore=shutil.ignore_patterns("generated", "__pycache__"))
    raw = copy / "raw"
    before = snapshot(raw)
    table(raw / "orders.csv", "order_id", duplicate="O01")
    table(raw / "lines.csv", "line_id")
    table(raw / "returns.csv", "event_id", duplicate="R09")
    run(copy / "run.py", folder)
    run(copy / "test_run.py", folder)
    require(before == snapshot(raw), "The returns example changed its inputs")
    outputs = {"eligible_lines": "line_id", "drivers": "days category",
               "rates": "week days category", "row_audit": "source row"}
    for name, keys in outputs.items():
        filename = f"generated/{name}.csv"
        require(table(copy / filename, keys) == table(CASE / filename, keys),
                f"Regenerated contents differ in {filename}")


def main():
    models = check_gallery()
    headers = check_sheets()
    print(f"Checked {len(models)} gallery records, recipes, source catalogue and {len(headers)} worksheets")
    with TemporaryDirectory(prefix="skill-check-") as temp:
        folder = Path(temp).resolve()
        check_starters(folder, models, headers)
        print("Checked all starters, blank sheets, individual sketches and overwrite refusal")
        check_returns(folder)
        print("Passed returns tests and reproduced all four outputs")
    for name in ("README.md", "TEMPLATES.md", "agents/openai.yaml"):
        require(read(ROOT / name).strip(), f"Empty file {name}")
    print(f"Checked {check_links(ROOT)} local Markdown links")
    print("Offline checks passed")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, TypeError, csv.Error, subprocess.TimeoutExpired) as exc:
        sys.exit(f"Check failed - {exc}")
