---
title: "Wastewater and stormwater"
description: "Sewage, its treatment and recycling, and stormwater harvested: indoor use returned to the sewers and other customers' trade waste, with infiltration a dwelling (dry weather) and a share of the rain…"
editUrl: false
---

`water/wastewater`

Sewage, its treatment and recycling, and stormwater harvested: indoor use returned to the sewers and other customers' trade waste, with infiltration a dwelling (dry weather) and a share of the rain on the sewered area (wet weather); treatment within its capacity over the step, the rest overflowing; a share of what is treated recycled within the recycling plants' capacity, the rest discharged; stormwater as rain × each zone's runoff coefficient (the surface model's), a share harvested within the schemes' capacity. Run it monthly, with water/demand.

## How it works

Sewage by zone: indoor use × `return_factor` (or people × `indoor_per_person`), other customers' use × `trade_factor`, infiltration (`infiltration` a dwelling a day) and `wet_weather_share` of the rain on the sewered area (zones' polygons or cells, or `zone_area` for points and zones without geometry; `sewered_share`). Treatment within `treatment_capacity` by date (the first value before the first date; overflows beyond it), recycling `recycling_share` of what is treated within `recycling_capacity`, stormwater runoff by `runoff_coefficient` with `harvest_share` harvested within `harvest_capacity`.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells); polygons give their area to the rain. |
| `global` | global layer | Run-wide values. |
| `indoor` | f64 on zones | Homes' indoor water in the step, ML (water/demand's `indoor`). Unconnected: people × `indoor_per_person`. |
| `people` | f64 on zones | People, where `indoor` isn't connected. |
| `non_residential` | f64 on zones | Other customers' water in the step, ML (water/demand's `non_residential`). |
| `dwellings` | f64 on zones | Dwellings connected to the sewers, for infiltration. |
| `runoff_coefficient` | f64 on zones | Share of rain that runs off (the surface model's `runoff_coefficient`). |
| `rainfall` | f64 on global | Rain in the step, mm (input/weather's). Unconnected: `rain_year` spread evenly. |

## Outputs

| Port | Carries | |
|---|---|---|
| `sewage` | f64 on zones | Sewage from the zone in the step, ML. |
| `runoff` | f64 on zones | Stormwater running off the zone in the step, ML. |
| `sewage_total` | f64 on global | Sewage in the step, ML. |
| `dry_weather` | f64 on global | Sewage in dry weather (returns, trade waste, infiltration) in the step, ML. |
| `wet_weather` | f64 on global | Rain entering the sewers in the step, ML. |
| `treated` | f64 on global | Sewage treated in the step, ML. |
| `overflow` | f64 on global | Sewage beyond treatment's capacity in the step, ML. |
| `recycled` | f64 on global | Treated water recycled in the step, ML (water/supply's `recycled`, where it is purified for drinking). |
| `discharged` | f64 on global | Treated water discharged in the step, ML. |
| `runoff_total` | f64 on global | Stormwater running off in the step, ML. |
| `harvested` | f64 on global | Stormwater harvested in the step, ML. |
| `sewage_year` | f64 on global | Sewage over the last year (the steps ending with this one), ML. |
| `recycled_year` | f64 on global | Recycled water over the last year, ML. |
| `harvested_year` | f64 on global | Stormwater harvested over the last year, ML. |
| `overflow_year` | f64 on global | Overflows over the last year, ML. |
| `per_dwelling` | f64 on global | Sewage a connected dwelling, kilolitres a year at the step's rate. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Dwellings per zone when `dwellings` isn't connected. (dwellings) |
| `harvest_capacity` |  | Stormwater harvesting's capacity by date, ML a year. Empty: unlimited. |
| `harvest_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The share of stormwater runoff harvested. |
| `indoor_per_person` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 115 | Indoor use a person a day where `indoor` isn't connected. (L/day) |
| `infiltration` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100 | Groundwater infiltrating the sewers a connected dwelling a day (dry weather). (L/day) |
| `people` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2500 | People per zone when `people` isn't connected. (people) |
| `rain_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 700 | Rain a year where `rainfall` isn't connected. (mm) |
| `recycling_capacity` |  | Recycling's capacity by date, ML a year, held until the next date. Empty: unlimited. |
| `recycling_share` | `0` | The share of treated water recycled by date. |
| `return_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | The share of indoor use returned to the sewers. |
| `runoff_coefficient` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Runoff coefficient where `runoff_coefficient` isn't connected. |
| `sewered_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | The share of each zone's area that is sewered. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `trade_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | The share of other customers' use returned as trade waste. |
| `treatment_capacity` |  | Treatment's capacity by date, ML a day, held until the next date. Empty: unlimited. |
| `wet_weather_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.01 | The share of the rain on the sewered area that enters the sewers. |
| `zone_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100 | A zone's area where the layer gives none (points). (ha) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
