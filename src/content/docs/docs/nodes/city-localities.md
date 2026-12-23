---
title: "Suburbs"
description: "Suburbs of a generated city, as the ABS's suburbs and localities (SAL) give them: its SA2s, each a suburb of the same name, with their district's profile (which 'city/prices' draws prices from)."
editUrl: false
---

`city/localities`

Suburbs of a generated city, as the ABS's suburbs and localities (SAL) give them: its SA2s, each a suburb of the same name, with their district's profile (which [`city/prices`](../../nodes/city-prices/) draws prices from).

## How it works

`city/localities`: suburbs (the SA2s, as `SAL_NAME21`). [`city/prices`](../../nodes/city-prices/): each suburb's median house or unit price in 2021 (the sales reports' `2021`), drawn from the spread of its district's profile's suburbs. [`city/surface_temperature`](../../nodes/city-surface-temperature/): a summer afternoon's land surface temperature on a grid (`band_1`, °C, as a Landsat surface temperature band), the mean over points in each cell of what covers the ground there (roofs 43 °C, roads 42, dry grassland 39, gardens 35, parks 31, water 23: judged values), with a little noise.

## Inputs

| Port | Carries | |
|---|---|---|
| `sa2` | layer | SA2s with their district and profile (from [`city/census_regions`](../../nodes/city-census-regions/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `localities` | zone layer | The suburbs (polygons). |
| `SAL_CODE21` | category on localities | The suburb's code. |
| `SAL_NAME21` | category on localities | Its name. |
| `district` | category on localities | Its district. |
| `profile` | category on localities | Its district's profile. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
