---
title: "Tree canopy"
description: "Tree canopy by row: established canopy grows and is lost at yearly rates, and is lost to infill (a share of a crown for each new dwelling, less where trees are protected) and to development…"
editUrl: false
---

`vegetation/canopy`

Tree canopy by row: established canopy grows and is lost at yearly rates, and is lost to infill (a share of a crown for each new dwelling, less where trees are protected) and to development (land\_cover/change's tree cover developed); planted trees survive establishment, then a yearly mortality, and their crowns grow towards a mature crown. Planting by row, region-wide, or to reach a canopy target by a year. Carbon stored and taken up by crown area (Nowak et al. 2013's urban averages by default), lost canopy releasing its carbon to the GPC's land account (V.2); uptake and the net are reported beside it.

## How it works

Canopy by row from `canopy` (a survey's share), else `cover`'s trees, else `start_canopy`: an established part that grows (`growth`) and is lost (`loss`) yearly, loses `loss_per_dwelling` for each new dwelling beyond those on land developed this step (`developed_ha` ÷ `land_per_dwelling`; less `protection`) and the trees development clears (`tree_lost_ha`); planted cohorts survive their first year (`establishment_survival`), then die at `mortality`, each crown `crown_area × (1 − e^(−age ÷ maturity))`; `max_canopy` stops growth (a row starting above it keeps its canopy). Planting by row (`planting`), region-wide by area (`trees_per_year`), or to `target_canopy` by `target_year` (each step, the shortfall at the target year after what the established canopy, young trees and the step's other planting will be by then, shared among the planting steps left, each tree counted at its crown then; met in its year). Carbon stored (`carbon_density`) and taken up (`sequestration`); releases to the GPC's land account (V.2, scope 1), uptake beside it.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones, mesh blocks or parcels (rows need an area). |
| `global` | global layer | Run-wide values. |
| `canopy` | f64 on zones | The start's canopy, a share of the row (an aerial survey's tree cover). Missing: `cover`'s tree cover, else `start_canopy`. |
| `cover` | \[f64; 11\] on zones | Land cover (WorldCover's shares), for the start's tree cover where `canopy` is missing. |
| `dwellings` | f64 on zones | Dwellings: each new one costs `loss_per_dwelling` of canopy, but those on land developed this step (`developed_ha`). |
| `tree_lost_ha` | f64 on zones | Tree cover developed this step, ha (land\_cover/change's `tree_lost_ha`). |
| `developed_ha` | f64 on zones | Land developed this step, ha (land\_cover/change's `converted_ha`): its dwellings (÷ `land_per_dwelling`) lose their trees through `tree_lost_ha`, not as infill. |
| `planting` | f64 on zones | Trees planted in the row a year. Unwired: `trees_per_year` and `target_canopy`. |
| `protection` | f64 on zones | Share of the canopy infill can't remove (tree protection controls). |
| `target` | f64 on zones | Each row's canopy target (a share; 0: none), where the target differs by row (urban rows alone, say). Unwired: `target_canopy` for every row. |

## Outputs

| Port | Carries | |
|---|---|---|
| `canopy` | f64 on zones | Canopy, a share of the row (land\_cover/change's `tree_share`, surface heat's `green_share`). |
| `canopy_m2` | f64 on zones | Canopy, m². |
| `planted` | f64 on zones | Trees planted this step. |
| `canopy_share` | f64 on global | Canopy as a share of the area. |
| `canopy_ha` | f64 on global | Canopy, ha. |
| `trees_planted` | f64 on global | Trees planted this step. |
| `young_trees` | f64 on global | Planted trees alive. |
| `carbon_t` | f64 on global | Carbon stored in canopy, t C. |
| `sequestered_t` | f64 on global | CO₂ taken up this step, t. |
| `released_t` | f64 on global | CO₂ released by canopy lost this step, t. |
| `net_t` | f64 on global | Net CO₂ to the atmosphere this step (released less taken up), t. |
| `emissions_v_2_s1` | \[f64; 8\] on global | Emissions, GPC V.2, scope 1: carbon released by canopy lost (CO₂; uptake is reported beside it, as the atmosphere only receives) (tonnes of each gas, less what has gone to the atmosphere). |
| `atmosphere` | \[f64; 8\] on global | Emissions to the atmosphere, tonnes of each gas. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `carbon_density` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 7.69 | Carbon stored per m² of crown (Nowak et al. 2013: US urban tree cover's average, 7.69). (kg C/m²) |
| `crown_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50 | A mature planted tree's crown (an 8 m spread). (m²) |
| `establishment_survival` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Planted trees alive after their first year. |
| `growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.01 | Yearly growth of established crowns (judgement; fitted to a city's canopy change). (/yr) |
| `land_per_dwelling` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 600 | Land a dwelling on developed land takes, to count the dwellings on `developed_ha` (land\_cover/change's own). (m²) |
| `loss` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.01 | Yearly loss of established canopy to age, storms and removals outside development (judgement; fitted to a city's canopy change). (/yr) |
| `loss_per_dwelling` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Canopy lost for each new dwelling (infill on established lots; judgement, fitted to a city's canopy change). (m²) |
| `maturity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Years for a planted tree's crown to reach 63% of its mature size. (years) |
| `max_canopy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | The most canopy a row can hold, as a share of it (a row that starts above it keeps its canopy, but it doesn't grow). |
| `mortality` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.04 | Yearly deaths of established planted trees. (/yr) |
| `protection` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Protected share when `protection` isn't wired. |
| `sequestration` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.28 | Carbon taken up per m² of crown a year (Nowak et al. 2013's gross average, 0.28). (kg C/m²/yr) |
| `start_canopy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | The start's canopy where neither `canopy` nor `cover` gives it. |
| `target_canopy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | A canopy target (a share; 0: none): rows short of it plant enough to reach it by `target_year`. |
| `target_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2050 | The year the target is to be reached. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `trees_per_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Trees planted a year across the rows, by area (when `planting` isn't wired). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
