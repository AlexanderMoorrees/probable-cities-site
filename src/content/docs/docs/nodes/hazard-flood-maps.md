---
title: "Flood (maps)"
description: "Flood depths by return period from maps: riverine depths as given (rasters read onto the grid and stacked into a vector, one per return period), and a river's stages above its channel flooding the…"
editUrl: false
---

`hazard/flood_maps`

Flood depths by return period from maps: riverine depths as given (rasters read onto the grid and stacked into a vector, one per return period), and a river's stages above its channel flooding the land they reach (height above the nearest drainage), for rivers no map covers; and the sea's: each return period's storm tide, raised by sea-level rise, floods the land the sea reaches without crossing higher ground (or all land below it, as a plain bathtub), to the tide's level. A cell's depth is the deepest of them; the start's extent at one return period draws a flood overlay.

## How it works

Depths by `return_periods` from maps (`depth`: rasters stacked into a vector); for rivers no map covers, a river's stages above its channel (`river_stage`, with `river` marking it): each cell floods to the stage above the river cell it drains to, where the river reaches it below that (height above the nearest drainage, joined to the river). And the sea's: each return period's `storm_tide` plus `sea_level_rise` (a time series of the IPCC's projections) and `base_offset` floods the land the sea (`sea`, or the cells without heights) reaches without crossing higher ground, or with `reach` = bathtub all land below it. A cell's depth is the deepest. Cells without heights are the sea unless `sea` is wired, so a void inland floods with the tide. `overlay`: where the start's `overlay_return_period` flood is deeper than `wet_depth` (a flood overlay as a study then would draw it).

## Inputs

| Port | Carries | |
|---|---|---|
| `cells` | grid layer | A grid. |
| `global` | global layer | Run-wide values. |
| `depth` | \[f64; 5\] on cells | Mapped depths by return period, m (`return_periods` order; no data: dry). Unwired: no riverine flooding. |
| `elevation` | f64 on cells | Height of the ground, m, on the storm tides' datum. Unwired: no flooding from the sea. |
| `sea` | f64 on cells | 1 where the sea is. Unwired: the cells without heights (so a void in the elevation inland floods with the tide: wire the sea where the elevation has holes). |
| `river` | f64 on cells | 1 in the river (city/terrain's `water`, or rivers rasterised), for `river_stage`. |
| `sea_level_rise` | f64 on global | Sea-level rise since the storm tides' base, m (a scenario's, from a time series: the IPCC's AR6 projections). |

## Outputs

| Port | Carries | |
|---|---|---|
| `depth` | \[f64; 5\] on cells | Depth by return period, m: the deepest of the maps', the river's and the sea's. |
| `coastal_depth` | \[f64; 5\] on cells | Depth from the sea by return period, m. |
| `return_periods` | \[f64; 5\] on global | The return periods, years. |
| `flooded_ha` | \[f64; 5\] on global | Land under more than `wet_depth` at each return period, ha. |
| `coastal_ha` | \[f64; 5\] on global | Land the sea floods by more than `wet_depth` at each return period, ha. |
| `overlay` | f64 on cells | 1 where the `overlay_return_period` flood was deeper than `wet_depth` at the start (a flood overlay as a study then would draw it), else 0. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `base_offset` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Added to the storm tides with the rise: the change between the tides' base period and the rise's (AR6's is 1995–2014). (m) |
| `overlay_return_period` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100 | The flood whose extent at the start draws the `overlay` (the nearest return period given). (yr) |
| `reach` | `connected` | Which land the sea floods: what it reaches from the sea below its level, or all land below it. One of `connected`, `bathtub`. |
| `return_periods` | `20, 50, 100, 200, 500` | Return periods of the maps' depths and the storm tides, years (or a chance a year, '1%'), from the most frequent. |
| `river_stage` |  | The river's rise above its channel by return period, m, in `return_periods` order ('1.0, 1.5, …'): it floods the land it reaches below that (height above the nearest drainage), for rivers no map covers (with maps, a cell takes the deeper). Empty: none. |
| `sea_level_rise` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Sea-level rise when `sea_level_rise` isn't wired. (m) |
| `storm_tide` |  | Storm tide levels by return period, m on the elevation's datum, in `return_periods` order ('1.0, 1.05, 1.12, …'). Empty: no flooding from the sea. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `wet_depth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Depth from which land counts as flooded. (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
