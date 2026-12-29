"""Regression checks for the hand-counted fixtures."""

import shutil
import tempfile
import unittest
from collections import Counter
from pathlib import Path
from unittest.mock import patch

import run


class ReturnsTest(unittest.TestCase):
    def setUp(self):
        self.audit, self.detail = run.analyze(run.HERE / "raw")

    def test_account_for_every_source_row(self):
        for table, expected in {
            "orders": (8, 2, 1),
            "lines": (16, 2, 2),
            "returns": (8, 2, 3),
        }.items():
            counts = Counter(status for (name, _, _), (status, _) in self.audit.items()
                             if name == table)
            self.assertEqual((counts["included"], counts["excluded"], counts["quarantined"]),
                             expected)
        self.assertEqual(self.audit["orders", 10, "O09"][1], "incomplete follow-up")
        self.assertEqual(self.audit["returns", 11, "R09"][0], "quarantined")

    def test_join_and_boundaries(self):
        lines = {row["line_id"]: (row["units"], row["returned_14d"], row["returned_30d"])
                 for row in self.detail}
        self.assertEqual(len(lines), len(self.detail))
        self.assertEqual(sum(row["units"] for row in self.detail), 80)
        self.assertEqual(lines["L09"], (6, 2, 3))  # Partial returns on days 2 and 21
        self.assertEqual(lines["L02"], (7, 1, 1))  # Day 1
        self.assertEqual(lines["L01"], (3, 2, 2))  # Day 14
        self.assertEqual(lines["L13"], (4, 0, 1))  # Day 30
        self.assertEqual(lines["L04"], (8, 0, 0))  # Day 31

    def test_incomplete_week_is_not_published(self):
        with patch.object(run, "AS_OF", run.AS_OF.replace(day=16)):
            with self.assertRaisesRegex(ValueError, "more follow-up"):
                run.analyze(run.HERE / "raw")

    def test_verdict_and_sensitivity(self):
        rates, drivers = run.summarize(self.detail)
        totals = {(week.day, days): (units, count, pct)
                  for week, days, group, units, count, pct in rates if group == "All"}
        self.assertEqual(totals, {
            (6, 30): (40, 5, "12.50"), (13, 30): (40, 8, "20.00"),
            (6, 14): (40, 5, "12.50"), (13, 14): (40, 4, "10.00"),
        })
        self.assertIn((30, "Apparel", "5.00", "5.00"), drivers)
        self.assertIn((30, "Accessories", "-2.50", "0.00"), drivers)

    def test_ambiguous_or_impossible_events_halt_the_run(self):
        for event, error in [("R01,L01,2025-01-19,1", "Conflicting"),
                             ("R99,L01,2025-01-20,2", "More units")]:
            with self.subTest(event=event), tempfile.TemporaryDirectory(dir=run.HERE) as temp:
                source = shutil.copytree(run.HERE / "raw", Path(temp) / "raw")
                with (source / "returns.csv").open("a", encoding="utf-8") as stream:
                    stream.write(event + "\n")
                with self.assertRaisesRegex(ValueError, error):
                    run.analyze(source)


if __name__ == "__main__":
    unittest.main()
