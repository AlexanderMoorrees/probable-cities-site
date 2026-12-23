---
title: "Aggregate into polygons"
description: "Summarises a field into the polygons that contain each row (cell centre or feature centroid): sum, mean, count, min or max."
editUrl: false
---

`adapter/aggregate`

Summarises a field into the polygons that contain each row (cell centre or feature centroid): sum, mean, count, min or max. Rows outside every polygon are ignored; polygons with nothing in them get 0 (sum, count) or NaN (mean, min, max). Agents whose rows change during a run are followed, and a sample's sums and counts stand for everyone.

## Inputs

| Port | Carries | |
|---|---|---|
| `from` | layer | Layer with the values (filled from the connected field). |
| `value` | any on from | Values to summarise. |
| `to` | layer | Polygon layer to summarise into. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on to | Summary per polygon. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `stat` | `sum` | How to combine the values in each polygon. One of `sum`, `mean`, `count`, `min`, `max`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
