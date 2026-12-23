---
title: "Development (zones)"
description: "Builds the region's new dwellings each year, split between infill (zoned capacity in existing areas) and greenfield (land a land-use model has made urban), placed where prices are high relative to…"
editUrl: false
---

`development/zonal_supply`

Builds the region's new dwellings each year, split between infill (zoned capacity in existing areas) and greenfield (land a land-use model has made urban), placed where prices are high relative to building costs and there is room.

## How it works

The region builds `demand` ÷ (1 − `vacancy`) dwellings a year (household growth from population, or a number; each household needs a dwelling plus its share of the usually empty ones), × (real mean price ÷ at the start)^`elasticity`, where prices are deflated by building costs rising `cost_growth` (4%) a year, so only prices outrunning costs draw more building. `greenfield_share` (40%: Melbourne's growth areas took about that share of new dwellings in 2011–2021) goes to greenfield room, the rest to **infill** room: zoned capacity (`capacity`, or the start × `capacity_factor` 1.3) above what stood at the start, scaled by `zoning_factor` from governance. **Greenfield** room is `greenfield_capacity` (planned lots, if given; any rise during a run adds room, so a planning model can release land) plus land a land-use model makes urban × `density` (15 dwellings per gross hectare). Infill goes to zones in proportion to room × (price ratio)^`sensitivity` (2), and optionally × (accessibility ÷ mean)^`access_weight` (0 by default); zones whose ratio is below `min_ratio` (1) build no infill. With `price_basis` `change` (the default) a zone's price ratio is the region's mean price ÷ `build_cost` at the start × how the zone's own real price has moved since; with `level`, its price ÷ cost. A price per dwelling mostly says what kind of dwelling is there (a $500,000 apartment, a $1.2 million house), not where building pays: by level, apartment areas fell below cost as costs outran prices, and the CBD built nothing for 20 years. By change, where infill goes is set by its room, that is the zoning, and by how prices move. Greenfield follows prices more weakly, room × (price ÷ cost)^`greenfield_sensitivity`, with no cut-off: a greenfield lot's price already reflects cheap outer land, so a low-priced corridor isn't unprofitable to build in (with infill's settings, the backcast built a third of the western corridors' growth; at 0, 0.5 and 1 its error is within 2%). What one kind can't place goes to the other; what neither can is the `shortfall`. `greenfield_demand` (greenfield's share plus what infill had no room for) and `greenfield_built` report greenfield building for a planning model. `greenfield_ha_wanted` asks a land-use model for next year's land.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `initial_dwellings` | f64 on zones | Dwellings at the start (Census G36 total private dwellings). |
| `capacity` | f64 on zones | Dwellings the zoning allows in existing areas. Unconnected: the start × capacity\_factor. |
| `price` | f64 on zones | Dwelling price now, $ (from prices; delayed). |
| `new_urban_ha` | f64 on zones | Hectares made urban this step (from a land-use model; delayed): greenfield room. |
| `greenfield_capacity` | f64 on zones | Dwellings planned on greenfield land (e.g. broadhectare land supply, or a planning model's growth areas). Its value at the start, and any rise in it later, add to the greenfield room. |
| `accessibility` | f64 on zones | Accessibility now (from accessibility; delayed): builders favour accessible places, for apartments especially. |
| `demand` | f64 on global | Dwellings wanted per year at the starting prices (e.g. household growth from population; delayed). |
| `zoning_factor` | f64 on global | Factor on infill capacity above what stood at the start (from governance). |

## Outputs

| Port | Carries | |
|---|---|---|
| `dwellings` | f64 on zones | Dwellings now. |
| `built` | f64 on zones | Dwellings built this step. |
| `infill_room` | f64 on zones | Dwellings infill could still add. |
| `greenfield_room` | f64 on zones | Dwellings greenfield land could still take. |
| `greenfield_share` | f64 on zones | Share of the dwellings built this step on greenfield land (0 where none were built; for infrastructure and council budgets). |
| `total_dwellings` | f64 on global | Dwellings in the region. |
| `completions` | f64 on global | Dwellings built this step. |
| `greenfield_built` | f64 on global | Dwellings built on greenfield land this step (take-up, for a planning model). |
| `greenfield_demand` | f64 on global | Dwellings wanted on greenfield land this step, built or not: greenfield's share and what infill had no room for (take-up for a planning model; at the start, the share expected in the first step). |
| `shortfall` | f64 on global | Dwellings wanted this step that had no room. |
| `greenfield_ha_wanted` | f64 on global | Hectares of new urban land wanted for next year's greenfield building (for a land-use model's demand). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `access_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | How strongly infill favours accessible zones (× (accessibility ÷ mean)^access\_weight). 0 by default: in the 2011–2021 backcast, prices alone put about the right share of growth in inner Melbourne. |
| `build_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 450000 | Cost of building a dwelling at the start, land excluded, in the start year's dollars (Rawlinsons 2021, a mid-range house or apartment: about $450,000; about $300,000 in 2011). ($) |
| `capacity_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.3 | Zoned infill capacity as a multiple of the start, when `capacity` isn't connected. |
| `cost_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.04 | Yearly rise in building costs, in the same (nominal) terms as prices (ABS Producer Price Index, house construction, Melbourne, 2011–2021: about 3–4% a year). (1/yr) |
| `demand` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30000 | Dwellings wanted per year when `demand` isn't connected (Greater Melbourne completed about 30,000–45,000 a year in 2011–2021; ABS Building Activity). (dwellings/yr) |
| `density` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Dwellings per hectare of new urban land (gross; Victoria's growth-area target is 20 per net developable hectare). (dwellings/ha) |
| `elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | How much the region's building rises as prices rise faster than building costs (× (real mean price ÷ start)^elasticity). |
| `greenfield_sensitivity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | How strongly greenfield building favours zones with high prices relative to cost. Weaker than infill's, with no cut-off: a greenfield lot's price already reflects cheap outer land, so low prices in a growth corridor don't make building there unprofitable (with infill's settings, the 2011–2021 backcast built a third of the western corridors' growth). |
| `greenfield_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Share of new dwellings meant for greenfield land (Melbourne's growth areas took about 40% of new dwellings in 2011–2021; Victorian Housing Development Data). |
| `initial_dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4000 | Dwellings per zone at the start when `initial_dwellings` isn't connected. (dwellings) |
| `min_ratio` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Price ÷ build cost below which a zone builds no infill. |
| `price_basis` | `change` | How infill compares zones' prices: `change`, each zone's real price relative to its own at the start (times the region's starting price ÷ cost), or `level`, price levels (which mostly reflect the kind of dwelling). One of `change`, `level`. |
| `sensitivity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | How strongly builders favour zones where the price is high relative to cost. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Share of dwellings normally empty: each new household needs 1 ÷ (1 − vacancy) dwellings (as in population; Census Greater Melbourne about 10%). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
