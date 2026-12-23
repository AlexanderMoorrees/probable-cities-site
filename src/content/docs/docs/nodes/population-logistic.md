---
title: "Population (logistic)"
description: "Total population grows logistically towards a carrying capacity, with random annual shocks."
editUrl: false
---

`population/logistic`

Total population grows logistically towards a carrying capacity, with random annual shocks. Converts growth into demand for newly developed cells.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |

## Outputs

| Port | Carries | |
|---|---|---|
| `population` | f64 on global | Total population. |
| `new_cells` | f64 on global | Cells of new development needed this step. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `carrying_capacity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000000 | Population the region can support. (people) |
| `growth_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Intrinsic annual growth rate. (1/yr) |
| `initial_population` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100000 | Population at time zero. (people) |
| `persons_per_cell` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50 | People housed by one newly developed cell. (people) |
| `shock_sd` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.005 | Standard deviation of annual relative shocks. (1/yr) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
