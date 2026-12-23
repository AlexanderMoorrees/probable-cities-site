---
title: "Weighted mean"
description: "(a × weight a + b × weight b) ÷ (weight a + weight b), row by row."
editUrl: false
---

`transform/weighted_mean`

(a × weight a + b × weight b) ÷ (weight a + weight b), row by row. A missing value (NaN), or a missing or non-positive weight, leaves that side out, so a row with one known value takes it; with neither, the result is missing. For example a dwelling price from house and unit medians, weighted by the numbers of houses and units.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected fields; connect a layer to convert the inputs onto it. |
| `a` | f64 on layer | First value. |
| `weight_a` | f64 on layer | Weight of a (1 if unconnected). |
| `b` | f64 on layer | Second value. |
| `weight_b` | f64 on layer | Weight of b (1 if unconnected). |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | The weighted mean of the known values. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `time_step` | 1 year | How much simulated time one step of this model covers. |
