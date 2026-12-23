---
title: "Realism scorecard"
description: "Scores filled or generated values against the truth, beside two naive baselines: the column's average, and a random draw from its known values."
editUrl: false
---

`generate/score`

Scores filled or generated values against the truth, beside two naive baselines: the column's average, and a random draw from its known values. For each column: how close the distribution is, how close the values are, and how close each zone's mean or shares are; for the layer: how well the correlations between columns and the clustering in space are kept. Every draw of a filling is scored and the scores averaged. The report shows with the node, and from `pc score`.

## How it works

The holdout hides a share of each column's known values at random, or every value in one zone; the scorecard compares the filling with the truth beside two naive baselines, the column's average and a random draw from its known values: the distribution (Kolmogorov–Smirnov distance, or the share distance for categories), the values (mean absolute error over the interquartile range, or the share wrong), each zone's mean or shares, the dependence between columns (rank correlations, and correlation ratios between categories and numbers) and the clustering in space (Moran's I). Scores are relative to each baseline: below 1 is better.

Both beat both baselines and keep the correlations between age, floors and use. The weak spot is construction year in a whole hidden suburb (distribution distance 0.30, random draws 0.19): Kensington's houses are older than similar buildings elsewhere in the City.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The layer scored. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `categories` |  | Category columns to work on, by name, separated by commas: each becomes an input of that name. |
| `neighbours` | 8 | Nearest rows each row is compared with for clustering (0: not measured). |
| `numbers` |  | Number columns to work on, by name, separated by commas: each becomes an input of that name. |
| `zone_column` |  | A column of the layer giving each row's zone, for the by-zone measures (empty: not measured). |
