---
title: "Slope"
description: "Slope of an elevation grid (a DEM through 'import/raster'), in percent: Horn's method over each cell's eight neighbours."
editUrl: false
---

`terrain/slope`

Slope of an elevation grid (a DEM through [`import/raster`](../../nodes/import-raster/)), in percent: Horn's method over each cell's eight neighbours.

## How it works

Slope in percent of an elevation grid (a DEM through [`import/raster`](../../nodes/import-raster/)), by Horn's method. On Vicmap Elevation's 10 m DEM at 20 m cells over Tarneit–Truganina: 1.2% on average (the basalt plains), steeper along the creeks.

## Inputs

| Port | Carries | |
|---|---|---|
| `elevation` | grid layer | The elevation grid. |
| `height` | f64 on elevation | Elevation, metres. |

## Outputs

| Port | Carries | |
|---|---|---|
| `slope` | f64 on elevation | Slope, percent (rise over run × 100). |
