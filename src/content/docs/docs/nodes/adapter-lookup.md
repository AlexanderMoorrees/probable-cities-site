---
title: "Look up polygon values"
description: "Gives each row of a layer (cell centre or feature centroid) the value of the polygon containing it, or 'fill' where there is none."
editUrl: false
---

`adapter/lookup`

Gives each row of a layer (cell centre or feature centroid) the value of the polygon containing it, or `fill` where there is none. For example zone-level rents onto parcels, or (output type `category`) each parcel's zone code. Agents whose rows change during a run are followed.

## Inputs

| Port | Carries | |
|---|---|---|
| `from` | layer | Polygon layer with the values (filled from the connected field). |
| `value` | any or category on from | Polygon values (numbers, or categories with output type `category`). |
| `to` | layer | Layer to receive the values. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on to | Value per row. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `fill` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Value for rows outside every polygon (categories: always missing). |
| `output_type` | `f64` | Number type of the result, or `category` to pass text categories through. One of `f64`, `f32`, `u32`, `i32`, `u8`, `category`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
