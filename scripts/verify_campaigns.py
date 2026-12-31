"""Independent parent/detail and exclusion checks, Python 3.10+ standard library.

Run --self-test or give a directory containing campaigns.csv and vehicles.csv.
Run this against prepared data separate from the dashboard's implementation.
No files are modified. See ford-verification.md for checks outside this script.
"""
import argparse
import csv
import json
import sys
from collections import Counter, defaultdict
from datetime import date
from hashlib import sha256
from pathlib import Path


def require(ok, message):
    if not ok:
        raise ValueError(message)


def table(path, fields):
    with path.open(encoding="utf-8-sig", newline="") as src:
        reader = csv.DictReader(src, strict=True)
        headers = reader.fieldnames or []
        require(len(set(headers)) == len(headers) and set(fields.split()) <= set(headers),
                f"{path.name} requires {fields} and unique headers")
        rows = list(reader)
        require(rows and all(None not in row and None not in row.values() for row in rows),
                f"{path.name} is empty or has a row of the wrong width")
        return rows


def audit(campaigns, vehicles, *, year=0, month=0, model="", family="", solo=False, limit=5):
    require(limit >= 0 and 0 <= month <= 12, "Invalid exclusion count or month")
    events, families, counts, records, hits = {}, defaultdict(set), Counter(), set(), set()
    for c in campaigns:
        k = c["campaign"].strip()
        require(k and k not in events, f"Missing or duplicate campaign {k!r}")
        units = c["potential_units"]
        require(units.isascii() and units.isdigit(), f"Invalid potential units in {k}")
        received = date.fromisoformat(c["report_received"])
        require(received.isoformat() == c["report_received"], "Require YYYY-MM-DD receipt date")
        events[k] = (received, int(units))
    years = sorted({received.year for received, _ in events.values()})
    require(years and (not year or year in years), "No such year in the source")
    for v in vehicles:
        record, k = v["record"].strip(), v["campaign"].strip()
        require(record and record not in records, f"Missing or duplicate record {record!r}")
        require(k in events, f"Orphan record {record!r}")
        records.add(record)
        name = " ".join((v["make"].strip(), v["model"].strip()))
        f = v["family"].strip()
        require(f and f == v["component"].partition(":")[0].strip(), f"Wrong family in {record}")
        families[k].add(f)
        counts[k] += 1
        if (not model or name.casefold() == model.casefold()) and (not family or f.casefold() == family.casefold()):
            hits.add(k)
    require(set(events) == set(counts), "Some campaigns have no vehicle detail")
    for c in campaigns:
        k = c["campaign"].strip()
        for field, n in (("vehicle_component_rows", counts[k]), ("component_families", len(families[k]))):
            if field in c:
                require(c[field] == str(n), f"{field} disagrees for {k}")
    by_year = {y: [] for y in years}
    for k in hits:
        received, units = events[k]
        if (not month or received.month == month) and (not solo or len(families[k]) == 1):
            by_year[received.year].append(k)
    chosen = [k for y in years if not year or year == y for k in by_year[y]]
    n = min(len(chosen), limit)

    def cut(ids):
        ranked = sorted(ids, key=lambda k: (-events[k][1], k))
        return {"campaigns": len(ids), "potential_units": sum(events[k][1] for k in ids),
                "largest_n": min(n, len(ids)), "outside_n_units": sum(events[k][1] for k in ranked[n:])}

    return {"selected": cut(chosen), "effective_limit": n,
            "annual": {str(y): cut(group) for y, group in by_year.items()},
            "if_repeated_on_detail": sum(events[k][1] * counts[k] for k in chosen),
            "if_repeated_on_family": sum(events[k][1] * len(families[k]) for k in chosen)}


def verify_export(rows, report, args):
    require(sorted(r["year"] for r in rows) == sorted(report["annual"]), "Missing or duplicate comparison year")
    for r in rows:
        expected = dict(report["annual"][r["year"]], selection_limit=report["effective_limit"],
                        month_filter=args.month or "all", model=args.model, family=args.family,
                        single_family_only=str(args.solo).lower())
        for field, value in expected.items():
            require(r[field].casefold() == str(value).casefold(),
                    f"Export mismatch for {r['year']} {field}, expected {value} and got {r[field]}")


def self_test():
    campaigns = [dict(campaign=k, report_received=y+"-01-02", potential_units=u)
                 for k, y, u in [("A", "2023", "10"), ("B", "2024", "20"), ("C", "2024", "20")]]
    details = [dict(record=str(i), campaign=k, make="Demo", model=m, family=f, component=f+":part")
               for i, (k, m, f) in enumerate([("A","X","Lights"), ("A","Y","Brakes"),
                                             ("B","X","Lights"), ("C","X","Lights")])]
    r = audit(campaigns, details, year=2023, model="Demo X", limit=5)
    require(r["effective_limit"] == 1 and r["annual"]["2024"]["outside_n_units"] == 20,
            "Exclusion cap or equal unit values failed")
    full = audit(campaigns, details)
    require(full["selected"]["potential_units"] == 50 and full["if_repeated_on_detail"] == 60,
            "Parent/detail reconciliation failed")
    for options, result in [({"model":"Demo Y","family":"Lights"}, 0), ({"solo":True}, 40),
                            ({"month":2}, 0), ({"family":"Lights"}, 50)]:
        require(audit(campaigns, details, **options)["selected"]["potential_units"] == result,
                "Same-row, single-family or empty selection failed")
    require(audit(campaigns, details, limit=0)["selected"]["outside_n_units"] == 50, "Zero cutoff failed")
    for parent, child in [(campaigns+campaigns[:1], details), (campaigns, details+details[:1]),
                          (campaigns, [dict(details[0], campaign="Z")]+details[1:])]:
        try:
            audit(parent, child)
        except ValueError:
            continue
        raise ValueError("Invalid input accepted")
    return {"passed": True, "scope": "Synthetic regression cases only"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clean", type=Path, nargs="?")
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--year", type=int, default=0, help="Receipt year, omit for all")
    parser.add_argument("--month", type=int, default=0)
    parser.add_argument("--model", default="", help="Exact make and model together")
    parser.add_argument("--family", default="")
    parser.add_argument("--solo", action="store_true")
    parser.add_argument("--limit", type=int, default=5)
    parser.add_argument("--stats", type=Path, help="Optional annual export with All campaigns selected")
    args = parser.parse_args()
    require(bool(args.clean) != args.self_test, "Supply the clean directory or --self-test")
    if args.self_test:
        require(len(sys.argv) == 2, "Run --self-test separately")
        return self_test()
    first, second = args.clean / "campaigns.csv", args.clean / "vehicles.csv"
    files = [first, second]
    report = audit(table(first, "campaign report_received potential_units"),
                   table(second, "record campaign make model family component"),
                   year=args.year, month=args.month, model=args.model,
                   family=args.family, solo=args.solo, limit=args.limit)
    report["filters"] = {k: getattr(args, k) for k in ("year","month","model","family","solo","limit")}
    if args.stats:
        rows = table(args.stats, "year month_filter model family type campaigns potential_units "
                     "largest_n outside_n_units selection_limit single_family_only")
        require(all(r["type"] == "All campaigns" for r in rows), "Clear campaign flags for this comparison")
        verify_export(rows, report, args)
        report["verified_export_rows"] = len(rows)
        files.append(args.stats)
    report["sha256"] = {p.name: sha256(p.read_bytes()).hexdigest() for p in files}
    return report


if __name__ == "__main__":
    try:
        print(json.dumps(main(), indent=2))
    except (OSError, ValueError, KeyError, csv.Error) as exc:
        sys.exit(f"Check failed - {exc}")
