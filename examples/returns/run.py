"""Rebuild the synthetic returns example with Python 3.10+."""

import csv
from collections import Counter
from datetime import date, timedelta
from fractions import Fraction
from pathlib import Path

HERE = Path(__file__).resolve().parent
AS_OF = date(2025, 2, 17)
WEEKS = (date(2025, 1, 6), date(2025, 1, 13))
GROUPS = ("Apparel", "Accessories")
WINDOWS = (14, 30)


def records(source, name, columns, audit):
    """Keep the first identical record. A conflicting key needs resolution."""
    seen = {}
    with (source / f"{name}.csv").open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if reader.fieldnames != columns.split():
            raise ValueError(f"Unexpected columns in {name}")
        for number, row in enumerate(reader, 2):
            key = row[reader.fieldnames[0]]
            ref = (name, number, key)
            if None in row or None in row.values() or not key.strip():
                raise ValueError(f"Missing key or malformed row {ref}")
            if key in seen:
                if row != seen[key]:
                    raise ValueError(f"Conflicting records for {ref}")
                audit[ref] = ("quarantined", "duplicate copy")
                continue
            seen[key] = row
            audit[ref] = ("included", "")
            yield ref, row


def analyze(source):
    last_sunday = max(WEEKS) + timedelta(days=6)
    if (AS_OF - last_sunday).days + 1 < max(WINDOWS):
        raise ValueError("The final comparison week needs more follow-up")
    audit = {}
    deliveries, excluded = {}, set()
    for ref, row in records(source, "orders", "order_id status delivered_on", audit):
        order = row["order_id"]
        if row["status"] == "cancelled":
            audit[ref] = ("excluded", "cancelled")
        elif row["status"] == "delivered":
            day = date.fromisoformat(row["delivered_on"])
            week = day - timedelta(days=day.weekday())
            if (AS_OF - day).days + 1 < max(WINDOWS):
                audit[ref] = ("excluded", "incomplete follow-up")
            elif week not in WEEKS:
                audit[ref] = ("excluded", "outside comparison")
            else:
                deliveries[order] = (day, week)
                continue
        else:
            raise ValueError(f"Unknown status at {ref}")
        excluded.add(order)

    lines, excluded_lines = {}, set()
    for ref, row in records(source, "lines", "line_id order_id category units", audit):
        line, order = row["line_id"], row["order_id"]
        units, group = int(row["units"]), row["category"]
        if units <= 0 or group not in GROUPS:
            audit[ref] = ("quarantined", "invalid quantity or category")
        elif order in excluded:
            audit[ref] = ("excluded", "order excluded")
            excluded_lines.add(line)
        elif order not in deliveries:
            audit[ref] = ("quarantined", "unknown order")
        else:
            lines[line] = (order, group, units)
    if {order for order, _, _ in lines.values()} != deliveries.keys():
        raise ValueError("An eligible delivery has no valid lines")

    # Aggregate partial returns before joining back to delivered quantities.
    returned = {days: Counter() for days in WINDOWS}
    received = Counter()
    for ref, row in records(source, "returns", "event_id line_id received_on units", audit):
        line, units = row["line_id"], int(row["units"])
        if line in excluded_lines:
            audit[ref] = ("excluded", "line excluded")
            continue
        if line not in lines:
            audit[ref] = ("quarantined", "unknown or invalid line")
            continue
        order, _, delivered = lines[line]
        day = date.fromisoformat(row["received_on"])
        age = (day - deliveries[order][0]).days + 1
        if units <= 0 or age < 1 or day > AS_OF:
            audit[ref] = ("quarantined", "invalid quantity or date")
            continue
        received[line] += units
        if received[line] > delivered:
            raise ValueError(f"More units returned than delivered on {line}")
        if age > max(WINDOWS):
            audit[ref] = ("excluded", "late return")
        for days in WINDOWS:
            if age <= days:
                returned[days][line] += units

    detail = []
    for line, (order, group, units) in lines.items():
        _, week = deliveries[order]
        result = dict(line_id=line, order_id=order, week=week, category=group, units=units)
        for days in WINDOWS:
            result[f"returned_{days}d"] = returned[days][line]
        detail.append(result)
    return audit, detail


def summarize(detail):
    rates, drivers = [], []
    for days in WINDOWS:
        weight, rate = {}, {}
        for week in WEEKS:
            rows = [r for r in detail if r["week"] == week]
            total = sum(r["units"] for r in rows)
            for group in (*GROUPS, "All"):
                subset = [r for r in rows if group == "All" or r["category"] == group]
                units = sum(r["units"] for r in subset)
                count = sum(r[f"returned_{days}d"] for r in subset)
                if not units:
                    raise ValueError(f"Missing denominator for {week} {group}")
                weight[week, group] = Fraction(units, total)
                rate[week, group] = Fraction(count, units)
                rates.append((week, days, group, units, count, f"{100 * count / units:.2f}"))
            assert sum(weight[week, g] for g in GROUPS) == 1
            assert sum(weight[week, g] * rate[week, g] for g in GROUPS) == rate[week, "All"]

        before, after = WEEKS
        change = rate[after, "All"] - rate[before, "All"]
        explained = 0
        for group in GROUPS:
            a, b = (before, group), (after, group)
            mix = (weight[b] - weight[a]) * rate[a]
            within = weight[b] * (rate[b] - rate[a])
            explained += mix + within
            drivers.append((days, group, *(f"{float(100 * x):.2f}" for x in (mix, within))))
        assert explained == change
    return rates, drivers


def write(path, header, rows):
    with path.open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(header.split())
        writer.writerows(rows)


def main():
    audit, detail = analyze(HERE / "raw")
    rates, drivers = summarize(detail)
    out = HERE / "generated"
    out.mkdir(exist_ok=True)
    write(out / "row_audit.csv", "source row key status reason",
          [(*ref, *result) for ref, result in audit.items()])
    write(out / "eligible_lines.csv", " ".join(detail[0]), (row.values() for row in detail))
    write(out / "rates.csv", "week days category delivered returned rate_pct", rates)
    write(out / "drivers.csv", "days category mix_pp within_pp", drivers)
    for week, days, category, units, count, pct in rates:
        if category == "All":
            print(f"{week}  {days} days  {count}/{units} = {pct}%")
    print("Source rows", dict(Counter(status for status, _ in audit.values())))


if __name__ == "__main__":
    main()
