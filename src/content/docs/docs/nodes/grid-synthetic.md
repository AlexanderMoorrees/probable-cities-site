---
title: "Synthetic grid"
description: "Generates a grid with smooth suitability, water bodies and a few urban centres."
editUrl: false
---

`grid/synthetic`

Generates a grid with smooth suitability, water bodies and a few urban centres. Deterministic for a given seed.

## Outputs

| Port | Carries | |
|---|---|---|
| `grid` | grid layer | The grid layer. |
| `land_use` | u8 on grid | 0 vacant, 1 urban, 2 water. |
| `suitability` | f32 on grid | Development suitability in \[0, 1\]. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `cell_size` | 30 | Cell edge length. (m) |
| `centre_radius` | 12 | Typical radius of an urban centre. (cells) |
| `centres` | 3 | Number of initial urban centres. |
| `height` | 500 | Cells down. |
| `origin_x` | 0 | West edge, in the CRS of any data it will be combined with. |
| `origin_y` | 0 | South edge, in the same CRS. |
| `seed` | 1 | Generator seed (independent of the run seed). |
| `water_share` | 0.1 | Share of cells that are water (never developable). |
| `width` | 500 | Cells across. |
