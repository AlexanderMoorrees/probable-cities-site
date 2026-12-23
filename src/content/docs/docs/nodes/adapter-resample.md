---
title: "Convert between layers"
description: "Moves a field onto another layer of any kind: grid to grid, polygons to grid, parcels to zones, one value to every row."
editUrl: false
---

`adapter/resample`

Moves a field onto another layer of any kind: grid to grid, polygons to grid, parcels to zones, one value to every row. Rows of the finer layer go to the row of the coarser one containing them; `samples` puts polygons onto a grid by several points per cell. Connecting a field straight into an input on another layer does the same automatically.

## How it works

Moves a field onto another layer of any kind by mean (area-weighted), sum (totals kept), majority, min or max, with optional sample points per cell for polygons onto a grid. It is what connections between layers do automatically, as a node of its own; **Make it a node** on a connection inserts one.

## Inputs

| Port | Carries | |
|---|---|---|
| `from` | layer | Layer with the values (filled from the connected field). |
| `value` | any or category on from | Values to move. |
| `to` | layer | Layer to move them onto. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on to | Values on the new layer. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `method` | `mean` | mean (area-weighted) for densities and shares; sum for counts (totals are kept); majority for classes and categories; min; max. One of `mean`, `sum`, `majority`, `min`, `max`. |
| `output_type` | `f64` | Number type of the result, or `category` to pass text categories through (majority, min or max). One of `f64`, `f32`, `u32`, `i32`, `u8`, `category`. |
| `samples` | 1 | Sample points along each cell edge when polygons go onto a grid (1: the centre). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
