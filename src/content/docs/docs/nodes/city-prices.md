---
title: "Suburb sale prices"
description: "Each suburb's median sale price in 2021, houses or units and apartments, as the Victorian property sales reports give them (the year's column, '2021'): drawn from the spread of the suburbs' medians…"
editUrl: false
---

`city/prices`

Each suburb's median sale price in 2021, houses or units and apartments, as the Victorian property sales reports give them (the year's column, '2021'): drawn from the spread of the suburbs' medians in its district's profile.

## How it works

[`city/localities`](../../nodes/city-localities/): suburbs (the SA2s, as `SAL_NAME21`). `city/prices`: each suburb's median house or unit price in 2021 (the sales reports' `2021`), drawn from the spread of its district's profile's suburbs. [`city/surface_temperature`](../../nodes/city-surface-temperature/): a summer afternoon's land surface temperature on a grid (`band_1`, °C, as a Landsat surface temperature band), the mean over points in each cell of what covers the ground there (roofs 43 °C, roads 42, dry grassland 39, gardens 35, parks 31, water 23: judged values), with a little noise.

## Inputs

| Port | Carries | |
|---|---|---|
| `localities` | layer | Suburbs with their district's profile (from [`city/localities`](../../nodes/city-localities/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `2021` | f64 on localities | The median sale price in 2021, $. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `dwelling` | `house` | Houses, or units and apartments. One of `house`, `unit`. |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
