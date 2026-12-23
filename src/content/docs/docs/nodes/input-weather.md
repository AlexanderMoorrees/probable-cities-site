---
title: "Weather"
description: "Daily weather, observed (a table of date, tmax, tmin, rain and irradiance) or generated (a Richardson-type generator: rain by a wet/dry Markov chain with gamma amounts, temperature by a seasonal…"
editUrl: false
---

`input/weather`

Daily weather, observed (a table of date, tmax, tmin, rain and irradiance) or generated (a Richardson-type generator: rain by a wet/dry Markov chain with gamma amounts, temperature by a seasonal cycle and a persistent anomaly, irradiance from clear skies at the latitude less cloud), summed and averaged over each step: temperatures, rain, wet days, heating and cooling degree days, hot days and irradiance. Changed for projections by a temperature shift and a rainfall scale by year (the delta method). Generated days are each replication's own draws.

## How it works

Daily weather over each step (temperatures, rain, wet days, heating and cooling degree days, hot days, irradiance), observed from a daily table or generated (a Richardson-type generator, the climate its parameters), changed for projections by a temperature shift and rainfall scale by year.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |

## Outputs

| Port | Carries | |
|---|---|---|
| `temperature` | f64 on global | Mean daily mean temperature over the step, °C. |
| `tmax_mean` | f64 on global | Mean daily maximum temperature, °C. |
| `tmax_highest` | f64 on global | Highest maximum temperature in the step, °C. |
| `tmin_lowest` | f64 on global | Lowest minimum temperature in the step, °C. |
| `rainfall` | f64 on global | Rain in the step, mm. |
| `wet_days` | f64 on global | Days with 1 mm of rain or more in the step. |
| `hdd` | f64 on global | Heating degree days in the step (base `heating_base`), °C-days. |
| `cdd` | f64 on global | Cooling degree days in the step (base `cooling_base`), °C-days. |
| `hot_days` | f64 on global | Days whose maximum reaches `hot` in the step. |
| `irradiance` | f64 on global | Mean daily global horizontal irradiance, kWh/m². |
| `days_by_temperature` | \[f64; 200\] on global | Days in the step by their mean temperature (the mean of maximum and minimum), in half-degree bins from −50 °C to +50 °C (the first and last also taking anything beyond): what heat and cold do to deaths (health/impacts). |
| `baseline_days` | \[f64; 200\] on global | Days of the baseline period (`baseline_period`) by mean temperature, in the same bins, observed where the table has them and generated (without changes) otherwise, the same every step: the place's climate, on which health/impacts places a curve by percentiles. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `annual_rain` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 700 | Rain a year (generated). (mm) |
| `anomaly_persistence` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | How much of a day's departure carries to the next (generated). |
| `anomaly_sd` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Standard deviation of days' departures from the seasonal mean (generated). (°C) |
| `baseline` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2005 | The year changes are counted from (the middle of the baseline period of the projections). |
| `baseline_period` |  | Years whose days make `baseline_days`, 'from-to' (1988-2009): observed where the table has them, generated without changes otherwise. Empty: none. |
| `changes` |  | Changes for a projection: `year = temperature shift (°C), rainfall scale` separated by ';', interpolated from none at `baseline`, held after the last (2050 = 1.5). |
| `cooling_base` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 18 | Base temperature of cooling degree days. (°C) |
| `diurnal_range` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Mean difference between the day's maximum and minimum (generated). (°C) |
| `heating_base` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 18 | Base temperature of heating degree days. (°C) |
| `hot` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 35 | A hot day's maximum, at least. (°C) |
| `latitude` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | Latitude, for the seasons' timing and irradiance. (°) |
| `mean_temperature` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 13 | Mean daily mean temperature over the year (generated). (°C) |
| `observed` |  | A daily table (CSV: date, tmax, tmin, rain, irradiance optional). Empty, or days it lacks: generated. |
| `seasonal_amplitude` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Half the difference between the warmest and coldest months' mean temperatures (generated). (°C) |
| `start` |  | The date the run starts, if not the run's (a date or a decimal year). Empty: the run's. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `wet_after_wet` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.55 | The chance of rain after a day with rain (generated): rain's persistence. |
| `wet_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 120 | Days a year with 1 mm of rain or more, as climate normals count them (generated; lighter rain falls on other days too). (days) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
