---
title: "Rasterise polygons"
description: "Copies a polygon field onto a grid: each cell takes the value of the polygon containing its centre, or 'fill' where there is none."
editUrl: false
---

`adapter/rasterize`

Copies a polygon field onto a grid: each cell takes the value of the polygon containing its centre, or `fill` where there is none. Both layers must use the same coordinate system.

## Inputs

| Port | Carries | |
|---|---|---|
| `features` | layer | Polygon layer (filled automatically from the connected field). |
| `value` | any on features | Polygon values to copy onto the grid. |
| `grid` | grid layer | Grid to fill. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on grid | Value per grid cell. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `fill` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Value for cells outside every polygon. |
| `output_type` | `f64` | Number type of the result. One of `f64`, `f32`, `u32`, `i32`, `u8`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
