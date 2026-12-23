---
title: "Planning (growth areas)"
description: "A strategic planner that keeps a target number of years of greenfield land supply: when supply runs short it designates contiguous precincts on vacant, unprotected land, preferring land next to the…"
editUrl: false
---

`planning/growth_areas`

A strategic planner that keeps a target number of years of greenfield land supply: when supply runs short it designates contiguous precincts on vacant, unprotected land, preferring land next to the urban edge and existing growth areas and with good access to jobs, and releases their lots after a lead time for preparing the plan.

## How it works

A strategic planner that keeps `target_years` (15; Plan Melbourne) of greenfield supply. On a land layer (a grid or polygons such as mesh blocks) with `land_use` (0 vacant, 1 urban, 2 excluded), `protected` (green wedges, conservation), `inside_boundary` (the urban growth boundary), `accessibility` and `suitability`. Each year: supply years = (unbuilt lots + lots in preparation) ÷ take-up, where take-up is a moving average (`takeup_smoothing` 0.3) of development's `greenfield_demand` (dwellings wanted on greenfield land, built or not, so a shortage of land doesn't lower the estimate of the need for it; or the `takeup` parameter, 15,000 lots a year: Melbourne's growth areas in the 2010s). When supply is below target × (1 + `stance_effect` × (stance − 0.5)), it designates precincts until the shortfall is covered: the best land seeds one and it grows through adjacent land, best first, to `precinct_ha` (1,500 ha). Land scores `access_weight` × ln(accessibility ÷ mean) + `contiguity_weight` (3) × share of urban or designated land within `contiguity_radius` (2 km) + `suitability_weight` × suitability + `randomness` × Gumbel noise; scores near a newly designated area rise as it is designated. Only vacant, unprotected, suitable land is used, inside the boundary unless `expand_boundary` and the land inside has run out. After `lead_time` (4 years: preparing a precinct structure plan and rezoning) a precinct's lots, `lots_per_ha` (11 per gross hectare: about 16–18 per net developable hectare, two-thirds developable) per hectare, are released. Outputs: `planned_lots` (cumulative, for development's `greenfield_capacity`), `stage` (0 not planned, 1 designated, 2 released), and run-wide `supply_years`, `pipeline_lots`, `released_lots` and `designated_ha`. Connect development's `greenfield_demand` to `takeup` with a delayed connection; `unbuilt` (development's unbuilt planned room, summed) is optional, otherwise it keeps its own count. Plans made before the start come from `initial_planned` (lots by row, e.g. Broadhectare) or `initial_years` of supply designated and released at once.

## Inputs

| Port | Carries | |
|---|---|---|
| `land` | layer | Land to plan: a grid or polygons such as mesh blocks or US census blocks. |
| `global` | global layer | Run-wide values. |
| `land_use` | u8 on land | Land use now (0 vacant, 1 urban, 2 excluded), e.g. from a land-use model or mesh-block categories. |
| `protected` | u8 on land | 1 where land may never be designated (green wedges, conservation areas). |
| `inside_boundary` | u8 on land | 1 inside the urban growth boundary; land outside is used only if the boundary may expand, once the land inside runs out. |
| `accessibility` | f64 on land | Accessibility (e.g. to jobs, from accessibility; delayed): planners favour well-connected land. |
| `suitability` | f32 on land | Physical suitability, 0–1 (0: never; slope, flooding). |
| `initial_planned` | f64 on land | Lots already planned at the start (e.g. Broadhectare land), released from the start. |
| `takeup` | f64 on global | Greenfield dwellings wanted this step (development's greenfield\_demand; delayed). Demand rather than what was built, so a shortage of land doesn't lower the planner's estimate of the need for it. |
| `unbuilt` | f64 on global | Unbuilt planned lots now (development's greenfield\_room, summed; delayed). Unconnected: lots released less take-up. |
| `stance` | f64 on global | 0 protective, 1 pro-growth (from a political model): scales the target. |

## Outputs

| Port | Carries | |
|---|---|---|
| `planned_lots` | f64 on land | Lots released for housing so far (connect to development's greenfield\_capacity). |
| `stage` | u8 on land | 0 not planned, 1 designated (plan in preparation), 2 released. |
| `supply_years` | f64 on global | Years of greenfield supply (unbuilt and in preparation) at the current take-up. |
| `pipeline_lots` | f64 on global | Lots designated but not yet released. |
| `released_lots` | f64 on global | Lots released this step. |
| `designated_ha` | f64 on global | Hectares designated so far. |
| `precincts` | zone layer | Precincts designated, as outlines: the land rows each grew through, merged. |
| `precinct_designated` | f64 on precincts | Calendar year designated. |
| `precinct_release` | f64 on precincts | Calendar year its lots are released (connect to greenfield development's `release`). |
| `precinct_lots` | f64 on precincts | Lots planned. |
| `precinct_ha` | f64 on precincts | Gross hectares. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `access_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Pull of accessibility (per unit of log accessibility). |
| `contiguity_radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2000 | Radius within which nearby urban and designated land counts. (m) |
| `contiguity_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Pull of urban or designated land nearby (per unit share): growth fronts move outward. |
| `expand_boundary` | off | Whether the planner may designate outside the growth boundary once the land inside runs out. |
| `initial_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Years of supply designated and released at once at the start, standing in for plans made before it when `initial_planned` isn't known. (yr) |
| `lead_time` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | Years from designating a precinct to releasing its lots (preparing a precinct structure plan and rezoning: typically 3–5). (yr) |
| `lots_per_ha` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 11 | Lots per gross hectare (about 16–18 per net developable hectare, two-thirds of it developable). (lots/ha) |
| `precinct_ha` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1500 | Gross area of a precinct (Melbourne's precinct structure plans: about 1,000–2,000 ha). (ha) |
| `randomness` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Weight of the random term (the planner's choices are uncertain). |
| `stance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Stance when `stance` isn't connected. |
| `stance_effect` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | How strongly the stance scales the target (× (1 + effect × (stance − 0.5))). |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for the precincts' years. Empty: the run's. |
| `suitability_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Pull of physical suitability. |
| `takeup` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15000 | Greenfield take-up when `takeup` isn't connected, and the starting average (Melbourne's growth areas: 15,000–20,000 lots a year in the 2010s). (lots/yr) |
| `takeup_smoothing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Weight of each year's take-up in its moving average. |
| `target_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Years of greenfield supply to keep (Plan Melbourne 2017–2050: at least 15 years). (yr) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
