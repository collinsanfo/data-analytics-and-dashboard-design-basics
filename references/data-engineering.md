# From source to trusted tables

Write one sentence for the decision, one for the population and one for the **grain**, meaning what one row represents. For example, a store manager needs the value of orders paid yesterday to check the daily close. One row in the orders table represents an order. One row in the lines table represents an item line within an order. The distinction determines which values can be added.

1. [Choose a source and confirm its permitted use](#choose-a-source-and-confirm-its-permitted-use)
2. [Capture a repeatable snapshot](#capture-a-repeatable-snapshot)
3. [Build tables with explicit rules](#build-tables-with-explicit-rules)
4. [Test a daily close in SQLite](#test-a-daily-close-in-sqlite)
5. [Record the evidence](#record-the-evidence)
6. [Decide whether to refresh](#decide-whether-to-refresh)

## Choose a source and confirm its permitted use

Compare candidate sources against the decision before downloading a large extract. Ask the owner for a data dictionary, a small permitted sample, change history and a control report that can be used to check the result.

| Question | Evidence to collect | When to pause |
|---|---|---|
| Does it measure the intended event? | Event definition, observation unit, keys, inclusion rules and historical changes | A shipment date is the only proxy for payment date and the distinction matters |
| Who is missing? | Sampling frame, channels, regions, dates, opt-outs, delays and suppression | The missing population could reverse the conclusion and cannot be isolated |
| Can we repeat it? | Named owner, stable identifier, revision policy, refresh lag, cost and availability | A mutable export has no as-of time or recoverable version |
| Can we use and share it? | Dated terms or grant, allowed purpose, audience, attribution, retention and redistribution limits | Permission is unclear for the planned use or destination |

Prefer the producer's documented data when it fits the question. If sources disagree, compare definitions, revisions, coverage, units and cutoff times before choosing one. Record the choice and the rejected alternative. A convenient proxy may support a narrower question if its limitations are visible.

Treat viewing, automated collection, analysis, model use, sharing aggregates and redistributing rows as separate permissions. Keep the evidence for each use you need. Respect access controls, collection limits and withdrawal requests. Exclude unnecessary identifying fields at extraction. Restrict joins that could reveal identities, review small groups and test exports, filters and drill-through for unintended disclosure. If a safe release is unclear, hold the affected output and use an approved aggregate or synthetic sample for development.

## Capture a repeatable snapshot

Choose a snapshot ID and a cutoff **before** extraction. Store the query or request specification, parameters, source version, schema, retrieval time in UTC, row count and a content hash or immutable version. Retain the original bytes only where permitted. Keep secrets, signed links and sensitive filter values out of logs. A matching hash proves that two byte sequences match. It cannot establish that the producer sent every record.

| Input | Capture | Check before accepting the extract |
|---|---|---|
| CSV or text | Original file, encoding, delimiter, quote rules, decimal convention and null markers | Parse quoted newlines with a CSV reader. Reject ragged rows, repeated headers and unexpected columns. Import identifiers as text to preserve leading zeros. Review formula-like text before spreadsheet export. |
| Workbook | File version, sheet or named range, header row, date system, calculation mode and refresh time | Inspect hidden or filtered rows, merged headers, repeated subtotals and external links. Check formula cells against recalculated values in a trusted copy. Confirm 1900 versus 1904 dates. Do not execute untrusted macros. |
| SQL | Parameterized query, selected columns, source snapshot or isolation level and typed bounds | Read related tables at one consistent cutoff. Use stable ordering with a unique tie breaker for paged reads. Compare counts and totals to a source-side query at that same cutoff. |
| API | Endpoint version, filters, ordering, page size, as-of parameter, page receipts and terminal condition | Follow the documented next link or cursor. Detect loops, duplicate keys across pages, truncated responses and missing terminal pages. Respect retry instructions, limit retries and quarantine incomplete pulls. |

For incremental loads, distinguish **event time** from **last changed time**. Read changes up to a fixed high watermark. Handle equal timestamps with a stable key or replay an overlap and merge by key and revision. Account for deletions, late arrivals and corrected prior periods. Advance the saved watermark only after the output passes validation and is published successfully. Replaying a completed batch must leave identical keys and totals.

## Build tables with explicit rules

| Layer | Contents | Exit check |
|---|---|---|
| Raw | Read-only permitted snapshot or a reference to a recoverable source version, plus its manifest | All expected parts arrived and the manifest matches |
| Staging | Parsed types, normalized units and source keys, with source row references and reject reasons | Every input row is accounted for once as accepted, rejected or excluded under a named rule |
| Curated | Validated facts, dimensions and reporting views with documented grain and metric versions | Keys, coverage, relationships and controls pass at the published grain |

Keep rejected rows in a restricted location with reasons and batch IDs. Log counts and issue references in the quality worksheet. A rejected record that could change the decision blocks that metric until resolved or explicitly scoped out.

### Normalize without losing meaning

- **Time.** Preserve the source timestamp and zone or offset. Resolve naive timestamps with the owner's time-zone rule. Quarantine ambiguous or nonexistent local times until a rule is available. Construct both reporting boundaries in the business zone and convert each to UTC. Filter from the inclusive start to the exclusive end. Local days can be shorter or longer than 24 hours. Keep dates without times as dates.
- **Money.** Store the currency code beside the amount. Use fixed decimal or integer minor units with the currency's documented scale. Keep sign, freight, tax, discounts, returns and rounding rules explicit. Group by currency unless a conversion rule specifies the rate source, quotation direction, effective date, rounding step and missing-rate treatment. Preserve the native amount. Block mixed-currency totals without a valid conversion.
- **Missingness.** Distinguish an observed zero, unknown value, inapplicable field, suppressed value and missing row. Compare expected entities or dates with observed keys. Profile missingness by period, channel and status. An open order may lack a payment time. A paid order without one cannot be assigned to a day. Keep imputed values flagged, explain the method and test whether excluding them changes the conclusion. Report undefined ratios as unavailable when the denominator is zero.
- **Duplicates.** Test the full business key. Identical amounts, names or dates can occur on distinct records. Remove a replay only when its key, version and payload match under an agreed rule. For corrections, keep the authoritative revision and the change history. Conflicting records tied on revision need investigation. Record the number of removals and their effect on totals.

### Model each observation once

Use one variable per column and one observation per row. Unpivot month columns into a period and value, retaining keys and units. Separate order, line, payment, return and inventory snapshot facts. For a common report, aggregate each fact to the shared dimensions first. Sum balances across compatible accounts at one instant. Recompute ratios from their components at each level.

Write the expected match count for **each side** of a join. For a many-to-one lookup, require a unique lookup key, measure unmatched facts and compare row counts and additive measures before and after the join. For historical dimensions, match the event to exactly one effective interval. Test for overlapping intervals and gaps. A genuine many-to-many allocation needs a bridge with explicit weights that sum to one per allocated fact, plus a check that the allocated total is conserved.

## Test a daily close in SQLite

The following synthetic example is independent of any other sample files. Run the SQL blocks in order in a fresh SQLite connection. The first block seeds a complete miniature snapshot. The day is 1 March 2025 in UTC. The separate close record stands in for a cashier's control report. In production obtain it independently of the transformation being checked.

### Fixture

All amounts are USD cents after discounts and before tax, shipping and subsequent refunds. Every line inherits its order's currency. There is one current status per order. In this example a paid order stays paid after a refund.

```sql
CREATE TEMP TABLE orders (
  order_id TEXT, status TEXT, paid_at TEXT, currency TEXT, total_cents INTEGER
);
INSERT INTO orders VALUES
  ('O1', 'paid', '2025-03-01T00:00:00Z', 'USD', 3000),
  ('O2', 'paid', '2025-03-01T16:30:00Z', 'USD', 3000),
  ('O3', 'open', NULL, 'USD', 1000),
  ('O4', 'paid', '2025-03-02T00:00:00Z', 'USD', 1000);
CREATE TEMP TABLE lines (order_id TEXT, line_no INTEGER, line_cents INTEGER);
INSERT INTO lines VALUES
  ('O1', 1, 1000), ('O1', 2, 2000), ('O2', 1, 3000),
  ('O3', 1, 1000), ('O4', 1, 1000);
CREATE TEMP TABLE daily_close (
  day_utc TEXT, currency TEXT, paid_orders INTEGER, paid_cents INTEGER
);
INSERT INTO daily_close VALUES ('2025-03-01', 'USD', 2, 6000);
```

### Check the grain before filtering

This query must return zero rows. The staging tables deliberately have no key constraints so that a bad extract can be diagnosed. Enforce validated keys in the curated tables.

```sql
SELECT 'orders' AS relation, order_id AS key1, NULL AS key2, COUNT(*) AS n
FROM orders GROUP BY order_id
HAVING NULLIF(TRIM(order_id), '') IS NULL OR COUNT(*) <> 1
UNION ALL
SELECT 'lines', order_id, line_no, COUNT(*)
FROM lines GROUP BY order_id, line_no
HAVING NULLIF(TRIM(order_id), '') IS NULL OR typeof(line_no) <> 'integer'
    OR line_no < 1 OR COUNT(*) <> 1
UNION ALL
SELECT 'daily_close', day_utc, currency, COUNT(*)
FROM daily_close GROUP BY day_utc, currency
HAVING NULLIF(TRIM(day_utc), '') IS NULL OR NULLIF(TRIM(currency), '') IS NULL
    OR COUNT(*) <> 1;
```

### Check values and coverage

Expect zero rows. This fixture uses normalized UTC timestamps at second precision. The string comparisons below depend on that convention. In a warehouse use typed timestamps and bound parameters. The control extract should contain only the requested day and currency.

```sql
SELECT 'invalid_order' AS issue, order_id FROM orders
WHERE status IS NULL OR status NOT IN ('paid', 'open')
   OR currency IS NOT 'USD' OR typeof(total_cents) <> 'integer' OR total_cents < 0
   OR (status = 'paid' AND (paid_at IS NULL OR
       strftime('%Y-%m-%dT%H:%M:%SZ', paid_at, '+0 seconds') IS NOT paid_at))
   OR (status = 'open' AND paid_at IS NOT NULL)
UNION ALL
SELECT 'invalid_line', l.order_id FROM lines AS l
LEFT JOIN orders AS o ON o.order_id = l.order_id
WHERE o.order_id IS NULL OR typeof(l.line_cents) <> 'integer' OR l.line_cents < 0
UNION ALL
SELECT 'line_total_mismatch', o.order_id FROM orders AS o
LEFT JOIN lines AS l ON l.order_id = o.order_id
GROUP BY o.order_id, o.total_cents
HAVING COUNT(l.order_id) = 0 OR SUM(l.line_cents) IS NOT o.total_cents
UNION ALL
SELECT 'invalid_control', day_utc FROM daily_close
WHERE day_utc IS NOT '2025-03-01' OR currency IS NOT 'USD'
   OR typeof(paid_orders) <> 'integer' OR paid_orders < 0
   OR typeof(paid_cents) <> 'integer' OR paid_cents < 0;
```

### Measure join inflation

The start boundary includes O1. The end boundary excludes O4. The following diagnostic deliberately repeats an order amount for each matching line.

```sql
CREATE TEMP VIEW paid AS
SELECT order_id, total_cents FROM orders
WHERE status = 'paid' AND currency = 'USD'
  AND paid_at >= '2025-03-01T00:00:00Z' AND paid_at < '2025-03-02T00:00:00Z';

SELECT COUNT(*) AS joined_rows, COUNT(DISTINCT p.order_id) AS order_count,
       SUM(p.total_cents) AS repeated_cents, SUM(DISTINCT p.total_cents) AS distinct_cents
FROM paid AS p JOIN lines AS l ON l.order_id = p.order_id;
```

Three joined rows yield 9,000 cents because O1 has two lines. Summing distinct amounts yields 3,000 cents because O1 and O2 have equal totals. Counting distinct orders fixes the count alone. Use the orders table for order measures. If line details are needed, reduce them to one row per order first.

### Reconcile to the close

Expect one row with two orders, three lines, 6,000 order cents, 6,000 line cents and two zero differences. A missing control yields null differences and must block release. Require a control even on a zero-activity day and confirm the extract is complete before treating an empty sum as zero.

```sql
WITH per_order AS (
  SELECT order_id, COUNT(*) AS n, SUM(line_cents) AS cents
  FROM lines GROUP BY order_id
), observed AS (
  SELECT COUNT(*) AS orders_n, COALESCE(SUM(l.n), 0) AS lines_n,
         COALESCE(SUM(p.total_cents), 0) AS order_value,
         COALESCE(SUM(l.cents), 0) AS line_value
  FROM paid AS p LEFT JOIN per_order AS l ON l.order_id = p.order_id
)
SELECT a.*, a.orders_n - c.paid_orders AS order_delta,
       a.order_value - c.paid_cents AS cents_delta
FROM observed AS a LEFT JOIN daily_close AS c
  ON c.day_utc = '2025-03-01' AND c.currency = 'USD';
```

Try inserting a second copy of line 1 for O1 in a disposable connection. The grain check must flag the duplicate and the value check must flag O1. A matching order total against the close cannot clear a failed line check.

## Record the evidence

Copy the worksheets into the project and replace the synthetic rows. Keep IDs stable across worksheets. Use one snapshot ID for parts captured at a consistent cutoff. Save new runs separately so later corrections do not erase earlier findings.

| Worksheet | How to fill it |
|---|---|
| [Source register](../assets/worksheets/source-register.csv) | One row per source snapshot. Give the owner, recoverable locator, selection reason, extraction specification, cutoff, retrieval time, version, count and rights evidence. Record restrictions and expiry even for internal data. |
| [Data dictionary](../assets/worksheets/data-dictionary.csv) | One row per field. Name the table, grain, type, unit, allowable values, missing rule, key role and source mapping. Mark sensitive fields and document transformations. |
| [Metric contract](../assets/worksheets/metric-contract.csv) | One row per versioned metric and decision ID. Agree on the decision, owner, population, event clock, input and output grain, formula, exclusions, unit, missing behavior and comparison tolerance before calculation. |
| [Quality log](../assets/worksheets/quality-log.csv) | One row per check per run with severity. Use blocking, warning or none according to decision impact. State the expected and observed result, impact, owner, evidence and disposition. Preserve failed attempts. The deliberate many-row join is a rejected approach, separate from the passing calculation. |
| [Reconciliation](../assets/worksheets/reconciliation.csv) | One row per run, metric, window and comparison slice. Record the independent reference, observed value, signed difference (observed minus reference), tolerance, outcome and follow-up. Compare in the same units before formatting. |

## Decide whether to refresh

**Hold** an affected release when rights are unresolved, an expected partition is missing, a required field changes meaning, a key or relationship fails, control evidence is absent or a difference exceeds the agreed tolerance. The example uses zero tolerance for counts and integer cents. In a real project set tolerances before seeing the differences. Test totals and important slices separately so offsetting errors cannot hide.

**Release with a caveat** only when a named owner accepts a quantified, bounded issue that leaves the stated decision valid. Show the limitation, affected dates and next review in the output. Suppress unsupported slices.

**Release** when mandatory checks pass, scope and freshness are visible, and the published view agrees with the validated table under the same filters. Build into a candidate version, switch the published pointer atomically where possible, then read back the visible totals and as-of time. Retain the previous approved version for rollback within the retention policy.

If a refresh fails, preserve the last verified version, show its actual as-of time and flag staleness. Hide data that is unsafe to rely on. Log the failed step, affected scope, batch, last good checkpoint and owner. Repair in staging, replay the batch, rerun checks and verify the consumer view before clearing the warning. Backfill affected periods and disclose material revisions.
