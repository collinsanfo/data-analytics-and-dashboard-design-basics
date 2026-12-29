# Decision testing

Write the action and the evidence it requires before examining results. A measured difference, a prediction and an effect caused by an intervention support different decisions. All examples below use synthetic data.

## Contents

- [Define the decision](#define-the-decision)
- [Match the design to the claim](#match-the-design-to-the-claim)
- [Select an estimator and uncertainty method](#select-an-estimator-and-uncertainty-method)
- [Plan sample size and duration](#plan-sample-size-and-duration)
- [Run an experiment](#run-an-experiment)
- [Investigate observational evidence](#investigate-observational-evidence)
- [Read an effect interval](#read-an-effect-interval)
- [Control repeated testing](#control-repeated-testing)
- [Translate effects into a decision](#translate-effects-into-a-decision)
- [Stress test the recommendation](#stress-test-the-recommendation)
- [Evaluate the intervention](#evaluate-the-intervention)

## Define the decision

Record these choices together so another analyst can reproduce the rule.

| Choice | Example for a revised sign-up form |
| --- | --- |
| Decision and owner | The product lead decides whether to roll out the new form |
| Population and unit | One record per eligible new account at first entry, assigned once |
| Intervention and comparison | Offer the revised form versus the current form in the same weeks |
| Outcome and horizon | At least one successful completion within seven elapsed days of assignment |
| Target effect | Difference in completion probability if all eligible accounts were assigned the revised form versus the current form |
| Minimum worthwhile gain | More than 1 percentage point at the planned volume and costs |
| Guardrail | Support contact rate must increase by less than 0.5 percentage points |
| Decision rule | Roll out only if the lower end of the primary 95% interval exceeds 1 point, the upper end of the guardrail 95% interval is below 0.5 points and validity checks pass |

This example uses a conservative rule. Set thresholds with the decision owner using costs, risk and reversibility. Distinguish a business threshold from the smallest effect a study has enough power to detect. Specify the fallback when evidence is inconclusive.

## Match the design to the claim

| Question | Preferred design | What to report |
| --- | --- | --- |
| What happened in the recorded population? | Reconcile the complete counts, denominators and coverage | Observed difference and data limitations |
| What might happen next? | Evaluate a model on later, unseen outcomes | Error against a baseline and predictive uncertainty |
| Did offering a change help? | Concurrent randomized assignment | Effect of assignment, interval, compliance and harms |
| What if assignment was by location? | Randomize locations or use a credible comparison design | Location count, imbalance, spillovers and cluster-aware uncertainty |
| What if everyone switched on one date? | Interrupted time series with sufficient pre- and post-change observations, ideally a comparison series | Level and trend changes, concurrent shocks and dependence |
| What if uptake was voluntary? | Emulate a defined trial with measured baseline confounders and comparable untreated units | Adjusted association, overlap, assumptions and sensitivity to hidden bias |
| What if a fixed cutoff determined eligibility? | Regression discontinuity when units cannot precisely manipulate the score and other influences vary smoothly through the cutoff | Local effect near the cutoff and sensitivity to bandwidth |

For a complete census of last month's transactions, a sampling interval adds little to a statement about that exact month. Uncertainty about missing records, future months or a counterfactual outcome needs its own analysis. See [Analysis methods](analysis-methods.md) for descriptive comparisons and forecasting.

## Select an estimator and uncertainty method

First identify the independent units. Five visits from each of 100 accounts provide 100 independent account histories only if those accounts are independent. Treat a matched pair, randomized site or repeated time block according to the design that created it.

| Outcome and design | Estimate | Practical uncertainty method and checks |
| --- | --- | --- |
| Binary, two independent groups | Difference in proportions, optionally risk ratio | Use a score-based difference interval for small samples or extreme rates. Fisher's exact test can test association in sparse 2 × 2 tables. Avoid a relative lift with zero baseline |
| Continuous, independent groups | Difference in means | Welch interval allows unequal variance. Check tail influence and effective sample size |
| Same units measured twice | Mean of within-unit differences | Paired interval or resample whole pairs. For paired binary outcomes inspect discordant pairs and use McNemar's test |
| Skewed wait or cost | Difference in medians or a specified percentile when this matches the decision | Bootstrap independent units with adequate tail support. A rank test need not test a median difference |
| Events with unequal exposure | Rate difference or rate ratio | Poisson model with log exposure as offset. Check excess variation, dependence and zero exposure. Consider negative binomial or robust uncertainty when justified |
| Time to event | Survival probability difference at a fixed horizon or difference in restricted mean time | Check censoring, competing events and units still at risk. Check proportional hazards before interpreting a constant hazard ratio |
| Ratio of totals | Ratio of summed components in each arm, then the contrast | Resample independent units with numerator and denominator together. Flag estimates unstable near zero exposure |

For a bootstrap, resample at the independent unit within the relevant arms or strata, rebuild the full estimate for each draw and inspect tail stability across seeds or more draws. Preserve matching and clusters. A simple row bootstrap loses dependence. With very few clusters, use design-based randomization inference where possible or a justified small-sample method. Report when the design supports little precision.

## Plan sample size and duration

**Two independent proportions.** Suppose baseline completion is 10% and the team wants 80% power to detect 12% versus 10% with equal allocation and a two-sided 5% test of zero difference. A normal approximation uses `p₀ = 0.10`, `p₁ = 0.12`, `p̄ = (p₀ + p₁) / 2` and the rounded critical values 1.96 and 0.84.

```text
n per arm ≈ ceil(
  (1.96 × sqrt(2p̄(1 − p̄)) + 0.84 × sqrt(p₀(1 − p₀) + p₁(1 − p₁)))²
  / (p₁ − p₀)²
)
```

This gives **3,837 accounts per arm**. It answers a test against zero. The rollout rule requires clearing a positive 1-point margin. At a true 2-point lift, only 1 point separates the expected effect from that margin. For a rough plan with the same two-sided 95% interval and 80% power to clear the margin, use the expected standard error under the alternative.

```text
n per arm ≈ ceil((1.96 + 0.84)² × (0.10 × 0.90 + 0.12 × 0.88) / (0.02 − 0.01)²)
          = 15,336
```

Validate the approximation with the actual analysis method or simulate repeated trials under plausible baseline rates. Size the guardrail separately and check the probability of passing all required criteria together. A study sized for completion can miss a meaningful increase in support contacts.

- For two independent means with equal expected standard deviation `σ`, equal allocation and a zero null, an approximate per-arm size is `ceil(2 × (z(1 − α/2) + z(1 − β))² × σ² / Δ²)`. Here `z` is the standard normal quantile, `α` the false-positive rate and `1 − β` the desired power. Use the effect `Δ` in the same units as the outcome.
- For equal-sized clusters of `m` units with within-cluster correlation `ρ`, a first planning multiplier is `1 + (m − 1)ρ`. At 20 accounts per group and correlation 0.05, this is 1.95. Plan enough independently assigned groups and model unequal sizes explicitly.
- For expected observation loss `q`, divide required enrollment by `1 − q` and round up. More enrollment improves precision but cannot remove bias caused by selective loss.
- Convert sample size to calendar time using eligible independent arrivals. At 2,000 total eligible accounts per day, 30,672 accounts need at least 16 enrollment days, then seven days for the last outcomes to mature. Round enrollment to full business cycles when relevant and allow for reporting lag.

## Run an experiment

1. **Before launch**, freeze eligibility, allocation, outcome code, exclusion rules, minimum duration, stopping rule and planned analyses. Check that the old and new forms log success identically. Test an A/A split with the same experience on both sides when instrumentation is uncertain.
2. **At assignment**, use a stable identifier and persist the assigned arm. Block on important pre-existing factors when planned. Assign at a higher level if users share treatment or capacity. Save the assignment count independently of downstream visits.
3. **During enrollment**, compare observed arm counts with the planned split using the actual allocation scheme. Investigate unexpected sample ratios, repeat assignment, crossed treatments, broken tracking and different observation loss. A balance test alone cannot validate randomization.
4. **At the cutoff**, allow the full outcome window. Analyze eligible units by their original assignment, including those who never completed the form. Report compliance separately. Restricting analysis to people who used the new feature can select unusually motivated accounts.
5. **Before interpretation**, reconcile assigned, observed, missing and excluded units by arm. Show the planned estimate even when additional exploratory cuts look better. Follow the prespecified harm and stopping rules.

## Investigate observational evidence

Draw a simple time order from baseline attributes to intervention, intermediate behavior and outcome. Define eligibility and start follow-up at comparable times in both groups. Classifying people by an eventual signup while counting their earlier survival as exposed creates immortal time bias.

For an adjusted comparison, identify pre-treatment causes of both uptake and outcome. Motivation, prior usage and device type might affect form choice and completion. A field created by the new form may mediate the effect. Conditioning on a shared consequence of uptake and outcome can also create a spurious association.

1. Choose a target population. Matching to treated accounts, weighting to all eligible accounts and restricting to common support can target different effects.
2. Compare covariate distributions and treatment probabilities before and after adjustment. Inspect standardized differences, missingness and extreme weights. A useful weight diagnostic is `effective n = (Σw)² / Σ(w²)`. This does not account for clustering by itself.
3. Flag regions with no comparable controls. Restrict the claim or collect better evidence. Show raw and adjusted results, report excluded groups and account for the estimation procedure in uncertainty calculations.
4. Vary plausible controls and timing. Test a pre-intervention outcome the treatment could not have caused. Good measured balance cannot rule out unmeasured confounding.

**Difference in differences.** A pilot region improves from 10% to 14% while a comparison region improves from 8% to 11%. The estimated contrast is `(14 − 10) − (11 − 8) = +1 percentage point`. A causal reading requires parallel untreated trends, no anticipation, no relevant spillovers or differential shocks, and a comparable population over time.

Plot several pre-periods and test placebo dates. Similar pre-trends support but cannot prove the assumption. With only two regions, region-level uncertainty is poorly identified. Treat this example as descriptive. For staggered rollout, compare each adoption cohort to never-treated or still-untreated units at the same time and check how effects vary by time since adoption.

## Read an effect interval

Consider a completed, fixed-size pilot with 5,000 independently assigned accounts per arm and full follow-up. The current form has 500 completions and the new form has 600. The difference is `12% − 10% = +2 percentage points`. Relative lift is 20%.

For these large independent groups, an approximate unpooled standard error and 95% confidence interval are

```text
SE = sqrt(0.10 × 0.90 / 5000 + 0.12 × 0.88 / 5000) ≈ 0.006255
CI = 0.02 ± 1.96 × SE ≈ [0.00774, 0.03226]
```

The interval spans **+0.77 to +3.23 percentage points**. It excludes zero but includes gains below the 1-point business threshold. The pilot alone does not clear the rollout rule. An unmeasured guardrail would also leave the decision open.

Under the design and model assumptions, the interval procedure covers the true effect in about 95% of repeated studies. It does not cover bias from a broken instrument. A p-value measures how unusual the result or a more extreme one would be under the specified null model. It cannot give the probability that the intervention works.

For an equivalence claim, define acceptable lower and upper margins in advance. With two one-sided tests at 5% each, require the corresponding two-sided 90% interval to lie entirely inside the margins. A wide interval crossing zero leaves both benefit and harm possible.

## Control repeated testing

- Choose a primary outcome and contrast. List variants, subgroups, horizons and interim looks. Distinguish claims that all conditions must pass from a search in which any favorable result can trigger action.
- For a family of confirmatory comparisons, Holm's procedure sorts `m` p-values from smallest to largest. Compare rank `i` to `α / (m − i + 1)` and stop rejecting at the first failure. With 0.010, 0.030 and 0.040 at 5%, the first passes 0.0167, the second fails 0.025 and the third remains unconfirmed.
- For exploratory screening, a false discovery rate procedure may suit the cost of follow-up. Check its dependence assumptions and label findings for replication. Test a subgroup interaction directly before claiming different treatment effects.
- With a fixed-sample test, resist stopping at the first favorable reading. If frequent decisions are necessary, define a sequential design with valid boundaries in advance. After an inconclusive completed pilot, plan a new study or use a valid preplanned extension.

## Translate effects into a decision

Let `N` be rollout volume, `d` incremental completion probability, `b` net contribution per extra completion, `c` variable cost per eligible account and `F` fixed incremental cost for the same horizon.

```text
incremental value = N × (d × b − c) − F
break-even gain   = (c + F / N) / b       for N > 0 and b > 0
```

At 10,000 accounts, 8 currency units per extra completion, 0.06 per account and 200 fixed cost, break-even is 1 percentage point. The pilot estimate implies 200 extra completions and **800 units of incremental value**. Transforming the unrounded effect interval at those fixed assumptions gives about **−181 to +1,781 units**. Future volume, costs and transfer to other populations add uncertainty.

| Conditional scenario | Eligible volume | Gain | Incremental value |
| --- | ---: | ---: | ---: |
| Lower uptake | 10,000 | 0.5 points | −400 |
| Pilot effect at half volume | 5,000 | 2 points | +300 |
| Pilot effect at planned volume | 10,000 | 2 points | +800 |

These are scenarios conditional on given inputs. Calling one a forecast requires evidence for future inputs and predictive performance. Include capacity constraints and displaced activity. If 200 extra completions exceed available service slots, price the overflow or cap the realizable gain.

For a prediction-triggered action, choose a threshold using held-out costs and capacity. Under a simple two-error loss with calibrated probabilities, zero cost for correct decisions, false-positive cost 2 and false-negative cost 8, flag when `p > 2 / (2 + 8) = 20%`. Check calibration, precision, recall and total cost at that threshold on later data. When acting changes outcomes, estimate the incremental benefit of acting. High baseline risk alone cannot identify who benefits.

## Stress test the recommendation

| Threat | Recalculate | What to retain |
| --- | --- | --- |
| Missing outcomes | Bound each arm by treating all unresolved cases first as failures, then as successes | Worst and best plausible differences and missingness by arm |
| Outliers or large sites | Inspect raw records, compare leave-one-site-out estimates and a prespecified robust statistic | Whether one site or record drives the action |
| Window or definition choice | Compare plausible maturity windows, cutoff dates and eligibility definitions | Changes in population and direction, including unfavorable results |
| Hidden confounding | Quantify the bias required to cross the action threshold and compare with plausible omitted influences | Assumptions under which a causal claim weakens |
| Economics or capacity | Vary volume, margin, costs and bottlenecks jointly where linked | Break-even inputs and which input is worth measuring next |

**Missingness example.** Suppose instead that each pilot arm has 100 unresolved outcomes among its 5,000 assigned accounts, with the same confirmed success counts. The new form could have 600–700 successes and the current form 500–600. The possible observed difference spans `(600 − 600) / 5000 = 0` to `(700 − 500) / 5000 = 4 percentage points`. These are missing-data bounds before sampling uncertainty. Investigate tracking before interpreting the original interval.

## Evaluate the intervention

Turn the recommendation into an executable plan. For the pilot above, hold broad rollout. Ask the product lead to confirm the cost assumptions and the analyst to size a follow-up for both completion and support contacts. Preserve concurrent controls and the seven-day observation window.

| Stage | Owner and action | Evidence or trigger |
| --- | --- | --- |
| Before exposure | Analyst freezes definitions and allocation. Operations verifies capacity | Assignment, outcome and support logs reconcile in a dry run |
| Limited release | Release owner verifies delivery and monitors operational harm | Pause on predefined failures such as assignment corruption or a broken submission path |
| Planned review | Analyst reads mature outcomes at the declared cutoff | Report counts, effect intervals, guardrails, deviations, costs and remaining uncertainty |
| Decision | Product lead records expand, hold, revise or withdraw | Apply the agreed gain and harm thresholds. Record the reason for any override |
| After expansion | Operations compares realized outcomes, cost and support burden with the plan | Keep a valid comparison where feasible. Set the next review date and rollback owner |

Archive the decision, data cutoff, analysis version and next measurement. A post-release trend can reveal deterioration. Attributing that trend to the release requires a credible counterfactual. Use the [decision paper guide](decision-papers.md) to present the evidence and recommendation.
