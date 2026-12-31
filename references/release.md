# Acceptance, release and follow-up

A release answers three questions. Can the intended reader make the decision? Can a second analyst reproduce the evidence? Can the service owner detect and recover from a bad update? Test the delivery format the reader will actually receive. A text brief needs claim, access and file checks. An interactive report also needs navigation, state and export checks.

1. [Define acceptance](#define-acceptance)
2. [Rebuild and reconcile](#rebuild-and-reconcile)
3. [Test the reader journey](#test-the-reader-journey)
4. [Check privacy and access](#check-privacy-and-access)
5. [Record the decision](#record-the-decision)
6. [Deliver and hand over](#deliver-and-hand-over)
7. [Monitor and recover](#monitor-and-recover)

## Define acceptance

Use the [Ford verification walkthrough](ford-verification.md) for a worked release. Distinguish extraction checks, numerical comparisons, rendered states, user journeys, actual downloads and independent rebuilds. Keep each result with the version and inputs it checked. After a fix rerun the failing selection and the wider set of affected journeys.

Give each decision a stable ID. Pin the candidate version, snapshot, metric definitions, reporting cutoff, audience, delivery channel and proposed decision deadline. State what would change the recommendation. Agree on tolerances and critical journeys before running tests.

Use the [acceptance worksheet](../assets/worksheets/acceptance.csv). Each row records one attempt. Give a retest a new test ID and link its predecessor. Duplicate a test for materially different roles, devices, environments or datasets. A screenshot should show the selection, version or run, time and result. For numeric checks retain the query or calculation and relevant output too. Use access-controlled evidence references when records are sensitive.

| Status | Meaning | Next action |
|---|---|---|
| `pass` | Actual behavior meets the stated condition with evidence | Include in the release record for this candidate |
| `fail` | A completed test contradicts the condition | Record impact, repair and retest |
| `blocked` | A required input, role or environment is unavailable | Name the dependency, owner and scope being held |
| `planned` | The test has yet to run | Leave actual and evidence empty until observed |
| `not_applicable` | The condition falls outside this delivery | Give the scope reason and reviewer |

Treat incorrect decisions, unauthorized exposure, omitted mandatory context and inaccessible core actions as blockers. A minor defect may be deferred if the authorized owner accepts its bounded impact, workaround and review date. Retest any checks affected by changes to data, code, permissions or formatting. Preserve earlier failures.

## Rebuild and reconcile

1. **Start clean.** Use a separate empty output location, the specified runtime, locked dependencies and documented configuration. Obtain the permitted snapshot by ID. Verify fingerprints, schema, reporting zone, currency, locale, sorting rules and any random seed. Keep secrets in the approved credential store.
2. **Follow the instructions literally.** Have a reviewer run the documented commands without relying on an author's notebook state, cached extracts or manual cell edits. Capture versions, start and finish times, exit status, warnings and output inventory. Record any undocumented prerequisite as a handover defect.
3. **Account for every input.** Reconcile counts and amounts at their original grain. Trace accepted, excluded and quarantined records. Check duplicate keys, unmatched lookups and join inflation using the [data checks](data-engineering.md#check-the-grain-before-filtering). Verify both period boundaries and the largest change.
4. **Calculate independently.** Check one material figure from source records using a different aggregation route or a separate control. Check a subgroup and the grand total. Recompute weighted rates from counts. Compare unrounded values under the agreed tolerance, then verify displayed rounding, signs, units and percentage points.
5. **Follow the figure to the reader.** Compare the validated table, displayed value, supporting text and downloaded file under the same filter. Capture discrepancies in the [reconciliation worksheet](../assets/worksheets/reconciliation.csv). Check that the selected period, denominator and as-of date travel with the export.
6. **Repeat the run.** Compare ordered business keys, values and dispositions. For deterministic files compare hashes. When generated timestamps or file metadata vary, document the allowed variation and compare normalized content. Investigate every other difference.

In the [daily close example](data-engineering.md#measure-join-inflation), the first attempt counts 9,000 cents against a 6,000-cent control. Keep the failed test. Verify the corrected result of two orders totaling 6,000 cents with zero differences. This establishes arithmetic accuracy for that fixture. The example supplies no recipient view or download, so test AC-03 remains blocked.

## Test the reader journey

Give a representative reviewer a task without coaching. For example, “Find the week with the higher 30-day return rate. Explain what was counted. Check one apparel line. Would your answer change at 14 days?” Record the first wrong turn, assistance required, answer and confidence. Compare against the [returns case](../examples/returns/README.md).

| Test | What to exercise | Acceptance evidence |
|---|---|---|
| Entry and roles | Enter the intended role, switch views, inspect a record and return | Correct question and permitted detail. Compatible filters persist. Back restores context in one step. |
| Selection and reset | Change one filter, combine filters, clear a selection, reset and refresh | All linked figures, labels, notes, tables and exports agree. Fixed comparisons are labeled. Reset restores the documented baseline. |
| Difficult states | Try zero, missing, suppressed, extreme, no-match, slow, failed and stale data | Each state has distinct wording. Invalid denominators cannot produce a plausible rate. A failed refresh cannot appear current. |
| Inclusive use | Complete the task with keyboard alone, visible focus, screen reader, touch, zoom, reduced motion and both themes | Labels and changes are announced. A reader can inspect values without hover, sound or color. Close returns focus to the trigger. |
| Layout | Use desktop and phone widths, both orientations, long labels and a large text setting | Controls, values and exit remain reachable. Notes do not obscure the decision. Record actual devices and any simulation limits. |
| Format | Reopen the final PDF, spreadsheet, offline bundle or hosted route as delivered | Check every page, download, link, table, filename and as-of note. Verify offline operation disconnected when promised. |

When diagnosing a failure, capture the smallest repeatable sequence and exact selection. A blank result after a filter change may mean no eligible records, an error or insufficient access. Verify which case occurred before changing the wording. For a dashboard, use the [design review](dashboard.md) and [mobile checks](mobile.md) for additional coverage.

## Check privacy and access

Write a role matrix with allowed populations, fields, detail level, download rights and sharing scope. Test with authorized representative accounts and synthetic records where possible. Record both an allowed action and an expected denial. Check direct links, saved selections, shared reports, exports, cached views after sign-out and revoked access. In a hosted system enforce access at the service or data layer. Changing the visible role selector must never grant additional privileges.

Review the **distributed bytes**. Inspect hidden sheets, pivot caches, formulas, comments, document properties, slide notes, embedded data, browser bundles and tooltip detail. Treat all content in an offline file as available to its recipients. Remove restricted fields before packaging. Check whether small groups or subtraction across filters can reveal individuals. Apply agreed suppression or broader grouping consistently to charts, tables and downloads. Redact test evidence too.

Hold the affected channel if rights, audience or access cannot be confirmed. Record allowable recipients, retention period, withdrawal method and the role responsible for removing expired extracts. For an offline copy, document any limits on recall before distribution.

## Record the decision

Use the [decision log](../assets/worksheets/decision-log.csv). Keep the recommendation, decision and implementation status separate. Record one immutable entry per decision revision with a unique entry ID. Refer back to the prior entry for corrections. List the relevant acceptance IDs in `test_ids` separated by a vertical bar. The sample evidence locators start at the skill root. Replace them with stable references accessible to your reviewers. Write the proposed action in a sentence a recipient can use.

> Keep the returns policy unchanged while the operations lead checks the late apparel receipts. The 30-day rate rose from 5 of 40 to 8 of 40 units. At 14 days it fell from 5 of 40 to 4 of 40. Only four orders contribute to each week. Review the next two fully observed delivery weeks and the missing reason codes before changing policy.

Give the alternative, including doing nothing, the cost of acting and waiting, uncertainty, target, guardrail, review date and reversal condition. Label uncosted options and proposed thresholds explicitly. The worksheet examples are synthetic. Their roles represent responsibilities, and neither example asserts actual approval or deployment.

| Responsibility | What to confirm |
|---|---|
| Data owner | Scope, permitted use, cutoff, source exceptions and retention |
| Independent analyst | Rebuild, reconciliation, sensitivity and unresolved measurement risk |
| Representative reader | Core task, interpretation, access and practical usability |
| Decision owner | Choice, trade-offs, resources, success criteria and follow-up |
| Release owner | Exact version, authorized audience, channel, release checks and recovery plan |

For each required signoff retain the person or role, timestamp, version, scope, decision and evidence reference. Leave approval pending until explicitly recorded. An approved recommendation and authorization to distribute the evidence can occur separately. Hold the affected scope when a mandatory test fails or is blocked. If a smaller release is viable, define it explicitly and rerun its acceptance tests.

## Deliver and hand over

Prepare an inventory with each artifact's version, destination, audience, owner, fingerprint and verification state. Include the brief or report, permitted dashboard and data, definitions, exclusions, source register, transformation code, run instructions, test evidence, open limitations and recovery procedure. Separate recipient files from restricted working materials.

Hand a second operator the steps to locate the inputs, refresh credentials through the approved channel, rebuild, validate, publish when authorized and restore the prior version. Ask them to demonstrate a clean refresh and a recovery rehearsal on a disposable copy. Document expected runtime, dependency owners, support contact and escalation path.

Record only the state observed. A local file can be **built** and **opened offline**. A hosted candidate can be **verified in staging**. After an authorized release, open the exact recipient location in a fresh session. Check audience, version, freshness, headline values and a download before marking it **verified in production**. If delivery cannot be checked, say what was delivered and which confirmation is pending.

## Monitor and recover

Set a schedule with the operator and decision owner. The triggers below illustrate a daily close. Replace them with agreed thresholds for the actual service.

| When | Signal and trigger | Owner and action |
|---|---|---|
| Each refresh | Missed cutoff, absent partition, schema drift or repeated batch | Operator holds promotion and checks the source receipt |
| Each candidate | Duplicate key, unmatched required record or nonzero cents difference | Analyst isolates the affected slice and reruns the control |
| After promotion | Wrong version, stale figures, unavailable download or role mismatch | Release owner verifies the recipient view and restores or restricts service |
| Scheduled decision review | Outcome misses target, guardrail breaks or new evidence reverses the finding | Decision owner records whether to continue, change, pause or reverse the action |

For an incident, work in this order.

1. Contain the impact. Pause affected refreshes, exports and downstream actions. Restrict access immediately for suspected exposure. Preserve a minimal protected record of the incident, timestamps and affected versions.
2. Establish scope. Identify the last verified version, impacted dates, recipients and decisions. Follow the agreed incident and notification process. Flag stale or incorrect output visibly.
3. Restore a safe state. Revert the compatible report, data and configuration together. Recheck access after restoration. If the earlier version is also unsafe, withdraw the affected view. Track downloaded copies and corrections separately.
4. Repair in isolation. Add a regression test for the failure, replay from the last verified checkpoint and reconcile affected periods. Check for duplicate deliveries or actions before replaying downstream jobs.
5. Reopen after the owner reviews the repair. Verify the actual recipient view, record the recovery time and disclose material revisions through the authorized channel. Link the incident, retest and any changed recommendation in the decision log.
