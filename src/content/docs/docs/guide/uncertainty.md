---
title: Uncertainty
description: Give parameters distributions, keep related ones together, and read a spread of outcomes.
---

A single run gives a single answer. Most of what goes into a city model isn't known that precisely, so Probable Cities lets you say how unsure you are and shows what that does to the result.

## Make a parameter uncertain

Select a node and click **~** beside a number. Choose a distribution:

| Distribution | Use it when |
|---|---|
| Uniform | You know the limits and nothing more |
| Triangular | You know the limits and a most likely value |
| Normal | Values cluster evenly around a mean |
| Truncated normal | The same, and some values are impossible |
| Log-normal | It can't be negative, and large values are possible |
| Beta | It's a share between 0 and 1 |
| Empirical | You have a list of observed or calibrated values |

Each replication draws one value and keeps it for the whole run.

## Seeds and replications

The seed fixes every random draw, so the same graph and seed give the same results on the same version. Two simulations with the same seed are **paired**: replication 12 of each draws the same uncertain parameters and faces the same chance events. Compare policies this way.

More replications give a smoother picture of the spread. They don't make the model more accurate. A hundred is usually enough for a middle value and a range. Use more when you care about rare outcomes.

## Keep related parameters together

Some unknowns move together, like incomes and rents. If they're drawn independently, the results can include futures that make no sense, and the spread will be wrong.

You can set rank correlations between uncertain parameters on a node. Each keeps its own distribution. If the correlations you give can't all hold at once, they're weakened until they can, and the app says so.

A calibration goes further and keeps whole sets of values that fitted the observations together.

## Read the results

**Batch results** shows, for each indicator:

- the median, the middle run
- the middle half of runs
- nine runs in ten, from the 5th to the 95th percentile
- the mean

The range reflects the uncertainty you described. It leaves out whatever you didn't: a fixed parameter that should have been uncertain, or something no model in the graph covers.

## Find out what matters

[Experiments](../running/) rank uncertain parameters by how much they move an outcome. Start with Morris screening, which is quick, and spend your research time on the few that matter.
