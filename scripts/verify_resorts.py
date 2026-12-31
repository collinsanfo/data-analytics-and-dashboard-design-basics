"""Reconcile a constant set of resorts across years. Amounts use the input currency and scale."""
import argparse
import csv
from decimal import Decimal, InvalidOperation
import json
from pathlib import Path


def totals(rows):
    grouped = {}
    for line, row in enumerate(rows, 2):
        try:
            name = row["resort"].strip()
            year = int(row["year"])
            revenue, expenses = (Decimal(row[k]) for k in ("revenue", "expenses"))
        except (KeyError, AttributeError, InvalidOperation, ValueError, TypeError) as error:
            raise ValueError(f"Invalid annual input on line {line}") from error
        if not (name and 1000 <= year <= 9999 and revenue.is_finite() and expenses.is_finite() and revenue > 0):
            raise ValueError(f"Check resort, year, positive revenue and finite expenses on line {line}")
        members = grouped.setdefault(year, {})
        if name in members:
            raise ValueError(f"Duplicate resort-year on line {line}")
        members[name] = (revenue, expenses)
    if not grouped:
        raise ValueError("No resort years")
    first = grouped[min(grouped)].keys()
    report = {}
    for year, sites in sorted(grouped.items()):
        if sites.keys() != first:
            raise ValueError(f"Different resort population in {year}. Reconcile the scope before comparison.")
        revenue, expenses = map(sum, zip(*sites.values()))
        income = revenue - expenses
        prior = report.get(year - 1)
        margin = 100 * income / revenue
        report[year] = dict(resorts=len(sites), revenue=revenue, expenses=expenses, income=income,
                            margin_pct=margin, margin_change_pp=margin - prior["margin_pct"] if prior else None)
        for key in ("revenue", "expenses", "income"):
            base = prior and prior[key]
            report[year][key + "_change_pct"] = (
                100 * (report[year][key] - base) / base if base and base > 0 else None)
    return report


def self_test():
    sample = [dict(resort=n, year=y, revenue=r, expenses=e) for y, n, r, e in (
        (2023, "A", 100, 120), (2023, "B", 900, 680),
        (2024, "A", 200, 190), (2024, "B", 1000, 770))]
    out = totals(sample)
    if (out[2023]["margin_pct"] != 20 or out[2023]["income_change_pct"] is not None
            or out[2024]["income_change_pct"] != 20 or out[2024]["margin_change_pp"] != 0):
        raise ValueError("Weighted margin or annual comparison failed")
    gap = totals([sample[0], dict(sample[0], year=2025)])
    if gap[2025]["margin_change_pp"] is not None or totals(sample[::2])[2024]["income_change_pct"] is not None:
        raise ValueError("Missing or negative baseline treated as comparable")
    for bad in ([], sample[:-1], [*sample, sample[0]], [dict(sample[1], revenue="NaN")]):
        try:
            totals(bad)
        except ValueError:
            continue
        raise ValueError("Invalid input accepted")
    print("Resort checks passed")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    source = cli.add_mutually_exclusive_group(required=True)
    source.add_argument("--self-test", action="store_true")
    source.add_argument("csv", type=Path, nargs="?", help="Annual CSV with resort,year,revenue,expenses")
    args = cli.parse_args()
    try:
        if args.self_test:
            self_test()
        else:
            with args.csv.open(encoding="utf-8-sig", newline="") as stream:
                print(json.dumps(totals(csv.DictReader(stream)), default=str, indent=2))
    except (ValueError, OSError, csv.Error) as exc:
        cli.error(str(exc))
