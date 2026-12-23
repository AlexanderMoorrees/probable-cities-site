---
title: "Rooftop solar"
description: "Rooftop solar by zone: adoption by Bass diffusion towards a market that payback sets (the dwellings able to host a system, renters at a fraction of owners' propensity, × a share falling with payback…"
editUrl: false
---

`energy/rooftop_solar`

Rooftop solar by zone: adoption by Bass diffusion towards a market that payback sets (the dwellings able to host a system, renters at a fraction of owners' propensity, × a share falling with payback, after NREL's dGen); output by PVWatts version 5 (the step's irradiance onto the panels by Liu and Jordan's method, hour by hour by the sun's height, the cells' temperature, system losses and the inverter's curve); batteries on a share of new systems; what homes use and export on the step's typical day. Run it monthly for the seasons.

## How it works

Systems by zone grow by Bass diffusion (`bass_p`, `bass_q`), solved exactly over each step, towards a market of the dwellings able to host one (`suitable`, or dwellings × `suitable_share`; renters at `rental_factor` of owners' propensity, `owners` or `owner_share`) × a share falling logistically with payback (`payback_half`, `payback_slope`). Payback: a new system's size (`system_kw`) × `cost_per_kw` less `rebate`, over a year's savings (output used at home at `retail_price`, the rest at `feed_in`), on the last year's yields. Output by PVWatts version 5: the step's daily irradiance (`irradiance`, or the top of the atmosphere's × `clearness`) onto equator-facing panels at `tilt` (Liu and Jordan's monthly-average method, Erbs et al.'s diffuse fraction), spread over the hours by the sun's height (a step longer than a month as its months, each on its own sun, the step's irradiance spread over them by the top of the atmosphere's); each hour's DC from the transmitted irradiance (less `reflection_loss`) and the cells' temperature (the air by hour, `daytime_warming`, plus `cell_rise` at 1,000 W/m²; `temperature_coefficient`), less `losses`, and AC by PVWatts' inverter curve (`inverter_efficiency`, clipped at `dc_ac_ratio`); systems age at `degradation`. Batteries on `battery_attach` of new systems (`battery_kwh`, `battery_efficiency`); each zone's mean system against its mean home's load (`household_load`) on the typical day gives what is used at home and exported, and batteries' flow by hour. Systems at the start: `installed` and `installed_kw`, or `initial_share` of the market at `initial_kw`.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (postcodes, census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `dwellings` | f64 on zones | Dwellings. |
| `suitable` | f64 on zones | Dwellings able to host a system (separate and semi-detached houses). Missing: dwellings × `suitable_share`. |
| `owners` | f64 on zones | The share of those dwellings their owners live in. Missing: `owner_share`. |
| `household_load` | f64 on zones | A home's electricity, MWh a year (energy/buildings' `per_dwelling`). Missing: `household_mwh`. |
| `installed` | f64 on zones | Systems at the start (a register's). Missing: the able market × `initial_share`. |
| `installed_kw` | f64 on zones | Their capacity at the start, kW. Missing: systems × `initial_kw`. |
| `irradiance` | f64 on global | Mean daily global horizontal irradiance over the step, kWh/m² (input/weather's). Unconnected: the top of the atmosphere's at the latitude × `clearness`. |
| `temperature` | f64 on global | Mean daily temperature over the step, °C (input/weather's). Unconnected: `temperature`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `systems` | f64 on zones | Systems. |
| `capacity_kw` | f64 on zones | Their capacity, kW (DC), aged. |
| `batteries` | f64 on zones | Systems with a battery. |
| `output` | f64 on zones | Output in the step, MWh (AC). |
| `self_consumed` | f64 on zones | Output used at home in the step (directly and through batteries), MWh. |
| `exported` | f64 on zones | Output exported to the grid in the step, MWh. |
| `penetration` | f64 on zones | Systems per dwelling. |
| `systems_total` | f64 on global | Systems. |
| `capacity_mw` | f64 on global | Capacity, MW (DC). |
| `output_total` | f64 on global | Output in the step, MWh. |
| `self_total` | f64 on global | Output used at home in the step, MWh. |
| `exported_total` | f64 on global | Output exported in the step, MWh. |
| `new_kw` | f64 on global | Capacity installed in the step, kW. |
| `hourly_output` | \[f64; 24\] on global | The step's typical day: rooftop output in each hour from midnight, MW. |
| `hourly_battery` | \[f64; 24\] on global | The typical day: batteries' flow to their homes in each hour, MW (+ discharging, − charging). |
| `hourly_exports` | \[f64; 24\] on global | The typical day: exports in each hour, MW. |
| `payback` | f64 on global | A new system's payback, years. |
| `yield` | f64 on global | A kW's output a day in the step, kWh. |
| `output_year` | f64 on zones | Output over the last year (the steps ending with this one), MWh: the year's total when recorded yearly. |
| `output_total_year` | f64 on global | Output over the last year, MWh. |
| `self_total_year` | f64 on global | Output used at home over the last year, MWh. |
| `exported_total_year` | f64 on global | Output exported over the last year, MWh. |
| `new_kw_year` | f64 on global | Capacity installed over the last year, kW. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `albedo` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | The ground's reflectance. |
| `bass_p` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.002 | Bass diffusion's innovation coefficient. (1/yr) |
| `bass_q` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.35 | Bass diffusion's imitation coefficient. (1/yr) |
| `battery_attach` | `0` | The share of new systems with a battery, by date. |
| `battery_efficiency` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | A battery's round-trip efficiency. |
| `battery_kwh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | A battery's usable capacity. (kWh) |
| `cell_rise` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 25 | Cells' temperature over the air's at 1,000 W/m². (°C) |
| `clearness` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Irradiance at the ground over the top of the atmosphere's (the clearness index) where `irradiance` isn't connected. |
| `cost_per_kw` | `1500` | A new system's cost per kW by date, in the graph's currency (installed, before rebates). |
| `daytime_warming` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | The afternoon's warmth over the day's mean (the air by hour about its mean). (°C) |
| `dc_ac_ratio` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.1 | Panels' rating over the inverter's. |
| `degradation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.005 | Panels' loss of output a year. (1/yr) |
| `dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Dwellings per zone when `dwellings` isn't connected. (dwellings) |
| `feed_in` | `0.05` | The feed-in tariff by date, per kWh exported. |
| `household_mwh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | A home's electricity where `household_load` is missing. (MWh/yr) |
| `initial_kw` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | A system's size at the start, where `installed_kw` is missing. (kW) |
| `initial_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Systems at the start as a share of the able market, where `installed` is missing. |
| `inverter_efficiency` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.96 | The inverter's nominal efficiency. |
| `latitude` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | Latitude (the panels face the equator). (°) |
| `losses` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.14 | System losses (soiling, shading, wiring, mismatch, availability). |
| `owner_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.65 | The share of those their owners live in, where `owners` is missing. |
| `payback_half` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | The payback at which half the able market would adopt. (yr) |
| `payback_slope` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | How fast the market falls as payback lengthens (the logistic's slope). (1/yr) |
| `rebate` | `0` | A rebate per new system by date, in the graph's currency. |
| `reflection_loss` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Irradiance reflected off the panels' cover. |
| `rental_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Rented homes' propensity to adopt relative to owners' (split incentives). |
| `retail_price` | `0.25` | Electricity's retail price by date, per kWh. |
| `suitable_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | The share of dwellings able to host a system, where `suitable` is missing. |
| `system_kw` | `5` | A new system's size by date, kW: `2015 = 4, 2025 = 9` (linear between, held beyond), or a number. |
| `temperature` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Mean daily temperature where `temperature` isn't connected. (°C) |
| `temperature_coefficient` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.0047 | Power's temperature coefficient. (1/°C) |
| `tilt` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | The panels' tilt. (°) |
| `time_step` | 1 month | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
