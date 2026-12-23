---
title: "Buildings' energy"
description: "Homes' and other buildings' energy by end use (heating, cooling, hot water, appliances and lighting, cooking) and fuel (electricity, gas, other fuels) from archetypes: homes by kind and era (the…"
editUrl: false
---

`energy/buildings`

Homes' and other buildings' energy by end use (heating, cooling, hot water, appliances and lighting, cooking) and fuel (electricity, gas, other fuels) from archetypes: homes by kind and era (the stock at the start, homes built since, homes built all-electric), useful heating and cooling per m² per degree day, hot water, cooking and appliances a year; each end use's technologies (gas heaters, heat pumps, resistive, wood) by their shares and efficiencies. Appliances burning fuel are replaced at the end of their lives by electric ones at the share `electrify` gives (electrification as turnover); retrofits cut the old stock's heating and cooling; `new_standard` scales new homes'. Writes each step's energy and its typical day's electricity by hour (each end use by its own shape): run it monthly for the seasons.

## How it works

Homes by kind (`by_kind`, or `dwellings` × `kind_shares`; the archetypes' kinds) and era: the stock at the start, homes built since with gas, homes built all-electric from `all_electric_from`. The archetypes (`archetypes`, `energy/buildings.ron`'s form) give each kind's floor area and, for old and new homes, useful heating and cooling per m² per degree day, useful hot water and cooking a year, and appliances' and lighting's electricity a year; other buildings the same per m² of floor (`floor_space`, or jobs × `floor_per_job`). Useful energy ÷ each technology's efficiency, by the technologies' shares (`technologies`, `other_technologies`), gives electricity, gas and other fuels by end use. *Electrification*: each step a technology's appliances are replaced at dt ÷ its end use's lifetime, those burning fuel by the electric technology at the share `electrify` gives by date (none given: like for like). *Retrofits*: `retrofit_rate` a year of the old stock not yet retrofitted, cutting heating and cooling by `retrofit_saving`; `new_standard` scales new homes' by date of building. Degree days from [`input/weather`](../../nodes/input-weather/) (`hdd`, `cdd`; or `hdd_year`, `cdd_year` spread evenly). The typical day's electricity by hour (`hourly`) takes each end use by its own shape; `per_dwelling` gives homes' electricity a year for rooftop solar. Emissions: fuels burnt at `gas_t_per_gj` and `other_t_per_gj` (scope 1), electricity at `grid_intensity` (scope 2), in GPC I.1 and I.2.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells). |
| `global` | global layer | Run-wide values. |
| `dwellings` | f64 on zones | Dwellings (from development, a population model or a Census), split by `kind_shares` unless `by_kind` is connected. |
| `by_kind` | \[f64; 3\] on zones | Dwellings by kind (the archetypes' kinds, in their order: house, attached, apartment for the built-in ones). Missing: `dwellings` × `kind_shares`. |
| `floor_space` | f64 on zones | Other buildings' floor space, m² (from commercial/space). Missing: jobs × `floor_per_job`. |
| `jobs` | f64 on zones | Jobs (from employment), for other buildings' floor space where `floor_space` is missing. |
| `hdd` | f64 on global | Heating degree days in the step (input/weather's `hdd`). Unconnected: `hdd_year` spread evenly. |
| `cdd` | f64 on global | Cooling degree days in the step (input/weather's `cdd`). Unconnected: `cdd_year` spread evenly. |
| `grid_intensity` | f64 on global | Electricity's emissions, t CO₂-e per MWh (energy/grid's `intensity`), for scope 2. |

## Outputs

| Port | Carries | |
|---|---|---|
| `electricity` | f64 on zones | Electricity used in the step, MWh. |
| `gas` | f64 on zones | Gas used in the step, GJ. |
| `other_fuels` | f64 on zones | Other fuels (wood, LPG) used in the step, GJ. |
| `homes_electricity` | f64 on zones | Homes' electricity in the step, MWh. |
| `homes_gas` | f64 on zones | Homes' gas in the step, GJ. |
| `per_dwelling` | f64 on zones | Homes' electricity per dwelling, MWh a year at the step's rate (for energy/rooftop\_solar's household load). |
| `electricity_total` | f64 on global | Electricity used in the step, MWh. |
| `gas_total` | f64 on global | Gas used in the step, GJ. |
| `other_total` | f64 on global | Other fuels used in the step, GJ. |
| `electricity_by_use` | \[f64; 5\] on global | Electricity in the step by end use (heating, cooling, hot water, appliances and lighting, cooking), MWh. |
| `gas_by_use` | \[f64; 5\] on global | Gas in the step by end use, GJ. |
| `hourly` | \[f64; 24\] on global | The step's typical day: electricity demand in each hour from midnight, MW (the step's days' mean). |
| `peak` | f64 on global | The typical day's highest hour, MW. |
| `heat_pump_share` | f64 on global | The share of homes' heating by electric technologies (the stock's mix and all-electric homes). |
| `all_electric` | f64 on global | Homes built all-electric. |
| `emissions_t` | f64 on global | Emissions in the step, t CO₂-e: fuels burnt (scope 1) and electricity (scope 2). |
| `electricity_year` | f64 on zones | Electricity used over the last year (the steps ending with this one), MWh: the year's total when recorded yearly. |
| `gas_year` | f64 on zones | Gas used over the last year, GJ. |
| `electricity_total_year` | f64 on global | Electricity used over the last year, MWh. |
| `gas_total_year` | f64 on global | Gas used over the last year, GJ. |
| `other_total_year` | f64 on global | Other fuels used over the last year, GJ. |
| `emissions_year` | f64 on global | Emissions over the last year, t CO₂-e. |
| `peak_year` | f64 on global | The highest typical day's peak over the last year, MW. |
| `emissions_i_1_s1` | \[f64; 8\] on global | Emissions, GPC I.1, scope 1: gas and other fuels burnt in homes (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_i_1_s2` | \[f64; 8\] on global | Emissions, GPC I.1, scope 2: electricity used in homes (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_i_2_s1` | \[f64; 8\] on global | Emissions, GPC I.2, scope 1: gas and other fuels burnt in other buildings (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_i_2_s2` | \[f64; 8\] on global | Emissions, GPC I.2, scope 2: electricity used in other buildings (tonnes of each gas, less what has gone to the atmosphere). |
| `atmosphere` | \[f64; 8\] on global | Emissions to the atmosphere, tonnes of each gas. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `all_electric_from` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9999 | From this date (a decimal year) new homes have no gas: every end use electric. 9999: never. |
| `archetypes` |  | Archetypes and technologies: a .ron file (energy/buildings.ron's form). Empty: the built-in neutral ones. |
| `cdd_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | Cooling degree days a year where `cdd` isn't connected. (°C-days) |
| `dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Dwellings per zone when `dwellings` isn't connected. (dwellings) |
| `electrify` |  | The share of fuel-burning appliances replaced by the end use's electric technology, by date: `heating: 2025 = 0.3, 2035 = 0.9; hot_water: …; cooking: …`. An end use not given: replaced like for like. |
| `floor_per_job` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Other buildings' floor space per job, where `floor_space` is missing. (m²) |
| `gas_t_per_gj` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0562 | Gas burnt's emissions, t CO₂-e per GJ. (t/GJ) |
| `grid_t_per_mwh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.48 | Electricity's emissions where `grid_intensity` isn't connected. (t/MWh) |
| `hdd_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2000 | Heating degree days a year where `hdd` isn't connected. (°C-days) |
| `jobs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Jobs per zone when `jobs` isn't connected. (jobs) |
| `kind_shares` | `house = 0.6, attached = 0.2, apartment = 0.2` | Dwellings' shares by kind where `by_kind` isn't connected: `kind = share` separated by commas. |
| `lifetime_cooking` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Cooktops' life. (yr) |
| `lifetime_heating` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 18 | Heating appliances' life. (yr) |
| `lifetime_hot_water` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 13 | Water heaters' life. (yr) |
| `new_standard` |  | New homes' heating and cooling relative to the `new` archetype, by date of building: `2025 = 1, 2030 = 0.7`. Empty: 1. |
| `other_t_per_gj` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0095 | Other fuels burnt's emissions (wood's methane and nitrous oxide; its CO₂ is biogenic), t CO₂-e per GJ. (t/GJ) |
| `other_technologies` | see the app | Other buildings' technologies' shares at the start, the same way. |
| `retrofit_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The share of the existing stock not yet retrofitted that is retrofitted a year. (1/yr) |
| `retrofit_saving` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | A retrofit's cut in heating and cooling. |
| `technologies` | see the app | Homes' technologies' shares at the start, by end use: `heating: gas = 0.4, heat_pump = 0.4, …; hot_water: …`. An end use not given: its first technology. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
