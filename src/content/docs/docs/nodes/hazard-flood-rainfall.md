---
title: "Flood (rainfall)"
description: "Flooding from rain on a grid: each design storm's bursts run off by TR-55's curve numbers (the cell's land cover shares weighted by their numbers for its soil's hydrologic group, its sealed share at…"
editUrl: false
---

`hazard/flood_rainfall`

Flooding from rain on a grid: each design storm's bursts run off by TR-55's curve numbers (the cell's land cover shares weighted by their numbers for its soil's hydrologic group, its sealed share at 98); drains take their capacity from urban ground; the rest runs downhill and ponds, filling depressions and spilling from one to the next (Barnes et al.'s fill–spill–merge), what reaches the grid's edge or the sea leaving. A return period's depth is the deepest its bursts leave, cell by cell. Rivers' own floods come from mapped depths (hazard/flood\_maps).

## How it works

Each design storm (`storms`: a return period, in years or as a chance a year, and its bursts' hours and rain) runs off by TR-55's curve numbers: each cell's `cover` (WorldCover's shares; unwired, `cover_mix`) weighted by their numbers for its `soil` group (HYSOGs250m's codes; dual groups as `dual_groups` says), its `impervious` share (unwired, the built-up share) at 98; Q = (P − λS)² ÷ (P − λS + S), S = 25400 ÷ CN − 254 mm, λ = `initial_abstraction`. Rain is the storm's × `rain_scale` (its spatial pattern) × `rain_factor` (the climate). Drains take `drainage_mm_h` × the burst's hours from the sealed and built-up ground. What is left runs downhill and ponds: depressions found once for the `elevation` (cells without data are the sea or beyond the area; water reaching them leaves) fill and spill into their neighbours, merging above their passes (Barnes et al.'s fill–spill–merge on a depression hierarchy). A return period's depth is the deepest its bursts leave, cell by cell, or `depth_other`'s (flood_maps' depths at the same return periods, checked against `periods_other`) where deeper. A rainfall series' event (`event_mm` over `event_hours`) gives `event_depth`. Outputs: `depth` by return period, `curve_number`, `return_periods`, the water ponded, the land flooded beyond `wet_depth` and the critical burst by return period.

## Inputs

| Port | Carries | |
|---|---|---|
| `cells` | grid layer | A grid of heights. |
| `global` | global layer | Run-wide values. |
| `elevation` | f64 on cells | Height of the ground, m (no data: the sea, or beyond the area; water reaching it leaves, so voids inland drain like the sea). |
| `cover` | \[f64; 11\] on cells | Land cover: shares of WorldCover's eleven classes (land\_cover/change's `cover`). Unwired: `cover_mix` everywhere. |
| `impervious` | f64 on cells | Sealed share of the cell (surface's `impervious`). Unwired: the built-up share. |
| `soil` | f64 on cells | Hydrologic soil group code: 1–4 for A–D, 11–14 for A/D, B/D, C/D and D/D (as HYSOGs250m numbers them). |
| `rain_scale` | f64 on cells | Rain here ÷ the storms' (design rainfall's spatial pattern: a grid of one return period and duration divided by its value where the storms were taken). |
| `drainage_mm_h` | f64 on cells | Capacity of the drains serving the cell's urban ground, mm an hour. |
| `rain_factor` | f64 on global | Rain in the climate now ÷ the storms' (a climate scenario's factor, from a time series). |
| `event_mm` | f64 on global | Rain of this step's event, mm, over `event_hours` (a rainfall series: its wettest burst each step, say), × `rain_factor` (leave that at 1 if the series is already the climate's). Unwired: none. |
| `depth_other` | \[f64; 8\] on cells | Depths from other floods by the same return periods, m (hazard/flood\_maps' `depth`: rivers and the sea): `depth` is the deeper of theirs and the rain's. |
| `periods_other` | \[f64; 8\] on global | The return periods of `depth_other` (hazard/flood\_maps' `return_periods`), checked against the storms'. Unwired: taken to be the storms'. |

## Outputs

| Port | Carries | |
|---|---|---|
| `depth` | \[f64; 8\] on cells | Depth of water by return period, m (the storms' order): the rain's, or `depth_other` where deeper. |
| `curve_number` | f64 on cells | The cell's curve number. |
| `event_depth` | f64 on cells | Depth from this step's event, m (0 without one). |
| `return_periods` | \[f64; 8\] on global | The storms' return periods, years. |
| `ponded_m3` | \[f64; 8\] on global | Rain standing on the ground at each return period, m³ (the deepest duration's, cell by cell). |
| `flooded_ha` | \[f64; 8\] on global | Land under more than `wet_depth` of water at each return period, ha (with `depth_other`). |
| `critical_hours` | \[f64; 8\] on global | The burst holding most water at each return period, hours (NaN where none ponds). |
| `event_ponded_m3` | f64 on global | Water standing from this step's event, m³. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `cn_table` |  | Curve numbers by class and soil group, `class A B C D; …`, replacing the built-in ones for the classes named. |
| `cover_mix` | `grassland 1` | Land cover where `cover` isn't wired: 'class share, …' of WorldCover's classes. |
| `drainage_mm_h` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Drain capacity where `drainage_mm_h` isn't wired, over the sealed and built-up ground: a burst's runoff there is less the capacity × its hours. 0: none (a city's minor drains often carry about the 20% AEP storm's intensity over their time of concentration). (mm/h) |
| `dual_groups` | `undrained` | How soils of a dual group (a high water table) are taken: undrained as D, or drained as their first letter. One of `undrained`, `drained`. |
| `event_hours` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 24 | Hours over which `event_mm` falls. (h) |
| `initial_abstraction` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Initial abstraction ÷ retention (λ). |
| `rain_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Rain ÷ the storms' when `rain_factor` isn't wired (1: today's climate; heavy rain grows about 7% a degree of warming, more for short bursts). |
| `soil_group` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Soil group code where `soil` isn't wired (3: group C). |
| `storms` | see the app | Design storms: `return period: hours mm, hours mm; …`, the return period in years or as a chance a year ('1%'), from the most frequent; each burst's duration (hours) and rain (mm). The deepest burst sets a cell's depth. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `wet_depth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Depth from which land counts as flooded in `flooded_ha`. (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
