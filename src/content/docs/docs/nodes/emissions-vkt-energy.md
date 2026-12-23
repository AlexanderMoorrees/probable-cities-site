---
title: "Emissions (driving and buildings)"
description: "Greenhouse emissions a year from driving (vehicle-kilometres × emissions per kilometre) and from homes and workplaces (electricity and gas), with a cleaner fleet and grid over time."
editUrl: false
---

`emissions/vkt_energy`

Greenhouse emissions a year from driving (vehicle-kilometres × emissions per kilometre) and from homes and workplaces (electricity and gas), with a cleaner fleet and grid over time.

## How it works

Driving: daily vehicle-kilometres × 365 × 0.18 kg CO₂-e per km (Australian light vehicles on the road; NTC), falling 1.5% a year. Buildings: per dwelling 5 MWh of electricity and 45 GJ of gas a year (Victoria, AEMO), per job 4 MWh and 20 GJ; electricity at 0.85 t/MWh (Victoria 2021, National Greenhouse Accounts Factors) falling 5% a year, gas at 0.0514 t/GJ.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `dwellings` | f64 on zones | Dwellings (from development). |
| `jobs` | f64 on zones | Jobs (from employment). |
| `zone_vkt` | f64 on zones | Daily vehicle-kilometres by zone (optional), to give zones their transport emissions. |
| `daily_vkt` | f64 on global | Vehicle-kilometres a day in the region (from traffic). |
| `grid_intensity` | f64 on global | Electricity's emissions, t CO₂-e per MWh (energy/grid's `intensity`). Unconnected: `grid_t_per_mwh` falling by `grid_decarbonisation`. |
| `fleet_kg_per_km` | f64 on global | The fleet's emissions per vehicle-kilometre, kg (fleet/vehicles' `tailpipe_kg_per_km`). Unconnected: `car_kg_per_km` falling by `fleet_improvement`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `building_t` | f64 on zones | Tonnes CO₂-e a year from the zone's homes and workplaces. |
| `transport_t` | f64 on zones | Tonnes CO₂-e a year from the zone's driving (NaN without zone\_vkt). |
| `total_building_t` | f64 on global | Tonnes CO₂-e a year from buildings. |
| `total_transport_t` | f64 on global | Tonnes CO₂-e a year from driving. |
| `total_t` | f64 on global | Tonnes CO₂-e a year, both. |
| `emissions_i_1_s1` | \[f64; 8\] on global | Emissions, GPC I.1, scope 1: gas burnt in homes (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_i_1_s2` | \[f64; 8\] on global | Emissions, GPC I.1, scope 2: electricity used in homes (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_i_2_s1` | \[f64; 8\] on global | Emissions, GPC I.2, scope 1: gas burnt at workplaces (offices, shops and industry together) (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_i_2_s2` | \[f64; 8\] on global | Emissions, GPC I.2, scope 2: electricity used at workplaces (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_ii_1_s1` | \[f64; 8\] on global | Emissions, GPC II.1, scope 1: driving (tonnes of each gas, less what has gone to the atmosphere). |
| `atmosphere` | \[f64; 8\] on global | Emissions to the atmosphere, tonnes of each gas. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `car_kg_per_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.18 | Fleet emissions per vehicle-kilometre now (Australian light vehicles about 0.18; NTC Carbon Dioxide Emissions Intensity reports, on-road). (kg/km) |
| `daily_vkt` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100000000 | Vehicle-kilometres a day when `daily_vkt` isn't connected (Greater Melbourne: about 100 million; ABS Survey of Motor Vehicle Use). (km/day) |
| `dwelling_gas_gj` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 45 | Gas per dwelling a year (Victoria, about 45 GJ; AEMO Gas Statement of Opportunities). (GJ/yr) |
| `dwelling_mwh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | Electricity per dwelling a year (Victoria, about 4–5 MWh; AEMO). (MWh/yr) |
| `dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4000 | Dwellings per zone when `dwellings` isn't connected. (dwellings) |
| `fleet_improvement` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.015 | Yearly fall in emissions per kilometre (electric and more efficient cars). (1/yr) |
| `gas_t_per_gj` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0514 | Gas emissions per GJ burnt (National Greenhouse Accounts Factors). (t/GJ) |
| `grid_decarbonisation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Yearly fall in electricity emissions per MWh. (1/yr) |
| `grid_t_per_mwh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Electricity emissions now (Victoria 2021, scope 2: about 0.85; National Greenhouse Accounts Factors). (t/MWh) |
| `job_gas_gj` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Gas per job a year. (GJ/yr) |
| `job_mwh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | Electricity per job a year (offices, shops, industry together). (MWh/yr) |
| `jobs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5000 | Jobs per zone when `jobs` isn't connected. (jobs) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
