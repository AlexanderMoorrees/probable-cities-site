---
title: "Hold out values"
description: "Hides some known values of the chosen columns, for scoring a filling against the truth: a share of each column's values chosen at random, or every value in one zone."
editUrl: false
---

`generate/holdout`

Hides some known values of the chosen columns, for scoring a filling against the truth: a share of each column's values chosen at random, or every value in one zone. Connect '\<column>\_held' to the filling and '\<column>\_hidden' to the scorecard.

## How it works

The holdout hides a share of each column's known values at random, or every value in one zone; the scorecard compares the filling with the truth beside two naive baselines, the column's average and a random draw from its known values: the distribution (Kolmogorov–Smirnov distance, or the share distance for categories), the values (mean absolute error over the interquartile range, or the share wrong), each zone's mean or shares, the dependence between columns (rank correlations, and correlation ratios between categories and numbers) and the clustering in space (Moran's I). Scores are relative to each baseline: below 1 is better.

Both beat both baselines and keep the correlations between age, floors and use. The weak spot is construction year in a whole hidden suburb (distribution distance 0.30, random draws 0.19): Kensington's houses are older than similar buildings elsewhere in the City.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The layer whose values to hide. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `categories` |  | Category columns to work on, by name, separated by commas: each becomes an input of that name. |
| `numbers` |  | Number columns to work on, by name, separated by commas: each becomes an input of that name. |
| `share` | 0.3 | Share of each column's known values to hide, chosen independently per column (when no zone is given). |
| `zone` |  | The zone to hide: its code, or its category label. |
| `zone_column` |  | A column of the layer giving each row's zone (a code or a category); with `zone`, every value in that zone is hidden instead of a share. |
