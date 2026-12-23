---
title: "Water demand"
description: "Water used by homes and others: indoor use per person by end use (showers, toilets, washing machines, taps, baths, dishwashers, leaks) scaled by fixtures' efficiency over time; outdoor use per…"
editUrl: false
---

`water/demand`

Water used by homes and others: indoor use per person by end use (showers, toilets, washing machines, taps, baths, dishwashers, leaks) scaled by fixtures' efficiency over time; outdoor use per dwelling, gardens watered against the step's deficit (reference evapotranspiration × a garden coefficient less effective rain; evapotranspiration by Hargreaves' equation from the step's temperatures, or given); restriction stages cutting outdoor and indoor use; campaigns scaling both; price by a constant elasticity; other demand per job; non-revenue water as a share of supply. Over a step longer than a month the deficit is added up month by month (the step's evapotranspiration spread by the sun's radiation, its rain evenly); over a shorter one each step's deficit stands alone, no soil water carried from one to the next, which overstates outdoor use (a day's rain doesn't offset the next day's evapotranspiration). Run it monthly, as gardens answer each month's weather.

## How it works

Homes' indoor use: people × `end_uses` (litres a person a day by end use; 115 by default) × `efficiency` by date. Outdoor use: dwellings by kind (`by_kind`, or `dwellings` × `kind_shares`) × each kind's garden (`gardens`, m²) × `watered_share` × `deficit_met` × the gardens' deficit, the step's reference evapotranspiration × `garden_coefficient` less `effective_rain` × rain (evapotranspiration given as `et0`, or by Hargreaves' equation from `temperature` and `tmax_mean` with the sun's radiation at `latitude`, or `et0_year` spread by radiation; rain given, or `rain_year`). Over a step longer than a month the deficit is added up month by month, evapotranspiration spread by radiation and rain evenly; over a shorter one each step's deficit stands alone (no soil water carried over), which overstates outdoor use, so run it monthly. Restriction stages (`stage` connected, usually [`water/supply`](../../nodes/water-supply/)'s through a delayed wire, or `stages` by date) cut outdoor and indoor use by `outdoor_cuts` and `indoor_cuts`, interpolated between stages; `conservation` scales habits by date; `price` by date at `price_elasticity`, relative to the run's start. Other customers: jobs × `per_job` × `non_residential_trend`; non-revenue water a share (`non_revenue_share`) of what is supplied. Outputs by zone (residential, indoor, outdoor, non-residential, total) and in all (the region's, the step's evapotranspiration and deficit, homes' use a person a day).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells). |
| `global` | global layer | Run-wide values. |
| `people` | f64 on zones | People (from a population model or a Census). |
| `dwellings` | f64 on zones | Dwellings, split by `kind_shares` unless `by_kind` is connected. |
| `by_kind` | \[f64; 3\] on zones | Dwellings by kind (house, attached, apartment). Missing: `dwellings` × `kind_shares`. |
| `jobs` | f64 on zones | Jobs (from employment), for other demand. |
| `temperature` | f64 on global | Mean daily mean temperature over the step, °C (input/weather's), for evapotranspiration. |
| `tmax_mean` | f64 on global | Mean daily maximum temperature, °C (input/weather's). |
| `rainfall` | f64 on global | Rain in the step, mm (input/weather's). Unconnected: `rain_year` spread evenly. |
| `et0` | f64 on global | Reference evapotranspiration in the step, mm, where it is known (a station's FAO-56 Penman–Monteith). Unconnected: Hargreaves' from `temperature` and `tmax_mean`, or `et0_year` by the season's radiation. |
| `stage` | f64 on global | Restriction stage in force (water/supply's `stage`, connected delayed). Unconnected: `stages`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `residential` | f64 on zones | Homes' water in the step, ML. |
| `indoor` | f64 on zones | Homes' indoor water in the step, ML (water/wastewater's `indoor`). |
| `outdoor` | f64 on zones | Homes' outdoor water in the step, ML. |
| `non_residential` | f64 on zones | Other customers' water in the step, ML (water/wastewater's `non_residential`). |
| `total` | f64 on zones | Customers' water in the step, ML. |
| `residential_total` | f64 on global | Homes' water in the step, ML. |
| `indoor_total` | f64 on global | Homes' indoor water in the step, ML. |
| `outdoor_total` | f64 on global | Homes' outdoor water in the step, ML. |
| `non_residential_total` | f64 on global | Other customers' water in the step, ML. |
| `non_revenue` | f64 on global | Non-revenue water in the step (leaks, the unmetered), ML. |
| `demand` | f64 on global | Water to be supplied in the step: customers' and non-revenue, ML (water/supply's `demand`). |
| `per_person` | f64 on global | Homes' water per person, litres a day, over the step. |
| `et0` | f64 on global | Reference evapotranspiration in the step, mm. |
| `deficit` | f64 on global | Gardens' deficit in the step, mm: evapotranspiration × the garden coefficient less effective rain. |
| `residential_total_year` | f64 on global | Homes' water over the last year (the steps ending with this one), ML. |
| `demand_year` | f64 on global | Water to be supplied over the last year, ML. |
| `per_person_year` | f64 on global | Homes' water per person over the last year, litres a day. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `conservation` | `1` | Homes' use relative to the habits of the start by date (campaigns, targets): `2008 = 1, 2008.5 = 0.85`. |
| `deficit_met` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The share of a watered garden's deficit made up with water. |
| `dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Dwellings per zone when `dwellings` isn't connected. (dwellings) |
| `effective_rain` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | The share of rain that counts against the deficit. |
| `efficiency` | `1` | Indoor use relative to `end_uses` by date (fixtures' turnover): `2000 = 1, 2020 = 0.8`. |
| `end_uses` | see the app | Indoor use, litres a person a day by end use: `shower = 40, toilet = 22, …`. |
| `et0_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1100 | Reference evapotranspiration a year where neither `et0` nor the temperatures are connected, spread by the season's radiation. (mm) |
| `garden_coefficient` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | Gardens' water need over reference evapotranspiration (FAO-56's crop coefficient for lawns and mixed plantings). |
| `gardens` | `house = 250, attached = 60, apartment = 0` | Garden area a dwelling by kind, m²: `house = 250, attached = 60, apartment = 0`. |
| `indoor_cuts` | `3 = 0.03, 4 = 0.1` | Indoor use cut by stage, the same way. |
| `jobs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Jobs per zone when `jobs` isn't connected. (jobs) |
| `kind_shares` | `house = 0.6, attached = 0.2, apartment = 0.2` | Dwellings' shares by kind where `by_kind` isn't connected. |
| `latitude` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | Latitude, for extraterrestrial radiation (Hargreaves). (°) |
| `non_residential_trend` | `1` | Other customers' use per job relative to the start by date. |
| `non_revenue_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Non-revenue water's share of what is supplied. |
| `outdoor_cuts` | `1 = 0.2, 2 = 0.4, 3 = 0.6, 4 = 0.9` | Outdoor use cut by stage: `stage = share`, linear between stages (stage 0 cuts nothing). |
| `people` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2500 | People per zone when `people` isn't connected. (people) |
| `per_job` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 150 | Other customers' water a job a day. (L/day) |
| `price` |  | The price of water by date (any unit); with `price_elasticity`, demand moves as (price ÷ the start's)^elasticity. Empty: no change. |
| `price_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.35 | Homes' price elasticity of demand. |
| `price_from` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The date (a decimal year) whose price `end_uses` and gardens' use are at, when that isn't the run's start (a run starting after the habits were measured). 0: the run's start. |
| `rain_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 700 | Rain a year where `rainfall` isn't connected. (mm) |
| `stages` |  | Restriction stages by date where `stage` isn't connected, held until the next date: `2030.5 = 1, 2031.25 = 3.5`. Empty: none. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `watered_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | The share of garden area watered. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
