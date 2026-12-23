---
title: "Grid from extent"
description: "A regular grid covering another layer's extent."
editUrl: false
---

`grid/from_extent`

A regular grid covering another layer's extent. `inside` marks cells whose centre lies in one of the layer's polygons (1) or not (0); for point and line layers every cell is inside.

## Inputs

| Port | Carries | |
|---|---|---|
| `extent` | layer | Layer to cover (any vector layer). |

## Outputs

| Port | Carries | |
|---|---|---|
| `grid` | grid layer | The grid. |
| `inside` | u8 on grid | 1 where the cell centre is inside the extent's polygons. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `cell_size` | 30 | Cell edge length. (CRS units) |
| `margin` | 0 | Extra cells added on every side. |
