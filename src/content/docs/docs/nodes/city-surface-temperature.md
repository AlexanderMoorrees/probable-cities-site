---
title: "Surface temperatures"
description: "A summer afternoon's land surface temperature on a grid over a generated city, as a Landsat scene's surface temperature band gives it (°C, in 'band_1'): each cell the mean over points within it of…"
editUrl: false
---

`city/surface_temperature`

A summer afternoon's land surface temperature on a grid over a generated city, as a Landsat scene's surface temperature band gives it (°C, in `band_1`): each cell the mean over points within it of what covers the ground there (roofs 43 °C, roads 42, dry grassland 39, gardens and yards 35, parks 31, water 23: judged from Landsat scenes of Melbourne), with a little noise.

## How it works

[`city/localities`](../../nodes/city-localities/): suburbs (the SA2s, as `SAL_NAME21`). [`city/prices`](../../nodes/city-prices/): each suburb's median house or unit price in 2021 (the sales reports' `2021`), drawn from the spread of its district's profile's suburbs. `city/surface_temperature`: a summer afternoon's land surface temperature on a grid (`band_1`, °C, as a Landsat surface temperature band), the mean over points in each cell of what covers the ground there (roofs 43 °C, roads 42, dry grassland 39, gardens 35, parks 31, water 23: judged values), with a little noise.

## Inputs

| Port | Carries | |
|---|---|---|
| `grid` | layer | The grid (from [`grid/from_extent`](../../nodes/grid-from-extent/)). |
| `zones` | layer | Blocks with their zone (from [`city/planning`](../../nodes/city-planning/)): parks are cooler. |
| `buildings` | layer | Buildings (footprints). |
| `roads` | layer | Roads (lines). |
| `water` | layer | Water (polygons). |

## Outputs

| Port | Carries | |
|---|---|---|
| `band_1` | f64 on grid | Land surface temperature, °C. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `noise` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Standard deviation of each cell's noise. (°C) |
| `road_half_width` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Half a road's paved width. (m) |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
