---
title: "Air quality (land-use regression)"
description: "Annual NO₂ or PM₂.₅ by zone from a land-use regression (the form Hoek et al."
editUrl: false
---

`air/land_use_regression`

Annual NO₂ or PM₂.₅ by zone from a land-use regression (the form Hoek et al. reviewed in 2008) fitted to a region's monitors: traffic within buffers, population density and land use around each monitor, fitted on the first step, then predicted at the zones' centres every step from their own surroundings. Gives the fit's R² and its leave-one-out error, and population-weighted exposure for health/impacts.

## How it works

A regression of the `monitors`' annual means (`observed`) on `predictors` (traffic within buffers, heavy traffic, population density, a land use share), fitted on the first step with traffic and predicted at the zones' centres each step within the monitors' ranges; R², the leave-one-out error and population-weighted exposure.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (polygons or grid cells): where the concentrations are predicted, at their centres. |
| `monitors` | layer | The monitoring stations (points). |
| `global` | global layer | Run-wide values. |
| `links` | layer | Road links with their lines (from 'Network from lines'). |
| `flow` | f64 on links | Traffic on each link: vehicles an hour in the peak in the busier direction (traffic/static\_assignment's `flow`), or vehicles a day both ways (annual average daily traffic), as `flow_basis` says. |
| `heavy_share` | f64 on links | Heavy vehicles' share of each link's traffic. |
| `population` | f64 on zones | Residents by zone (for population density). |
| `land_use` | f64 on zones | A land use share of each zone (industrial, say), for the `land_use` predictor. |
| `observed` | f64 on monitors | The annual mean at each monitor, µg/m³ (missing values are left out). |

## Outputs

| Port | Carries | |
|---|---|---|
| `concentration` | f64 on zones | Annual mean predicted at the zone's centre, µg/m³. |
| `exposure` | f64 on global | Population-weighted concentration, µg/m³. |
| `r2` | f64 on global | The fit's R² at the monitors. |
| `loo_rmse` | f64 on global | The error with each monitor left out in turn (root mean square), µg/m³. |
| `monitors_used` | f64 on global | Monitors with observations in the fit. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `flow_basis` | `peak_hour` | What `flow` is: the peak hour in the busier direction (÷ `peak_hour_factor` ÷ `peak_direction_share` for a day both ways), or vehicles a day both ways (a daily flow in one direction, as traffic/mesoscopic's, wants doubling first). One of `peak_hour`, `daily`. |
| `heavy_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.07 | Heavy vehicles' share of traffic where `heavy_share` isn't connected. |
| `peak_direction_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | The busier direction's share of a two-way road's peak hour (the planning D factor), for peak-hour flows. |
| `peak_hour_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | The peak hour's share of a day's traffic (the planning K factor), for peak-hour flows. |
| `predictors` | `traffic_500, population` | The predictors, separated by commas: traffic\_\<m> (vehicle-km a day within m metres), heavy\_\<m> (heavy vehicles'), population (the zone's people per km²), land\_use. Fewer than the monitors less one. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
