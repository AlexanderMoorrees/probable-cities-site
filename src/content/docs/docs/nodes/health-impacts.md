---
title: "Health impacts"
description: "Deaths by zone and age band attributable to heat and cold (a temperature–mortality curve over each step's days by mean temperature; by default Gasparrini et al.'s, pooled over 13 countries)…"
editUrl: false
---

`health/impacts`

Deaths by zone and age band attributable to heat and cold (a temperature–mortality curve over each step's days by mean temperature; by default Gasparrini et al.'s, pooled over 13 countries), prevented by walking and cycling (WHO HEAT's relative risks by minutes a week), and attributable to any other exposure with an exposure–response function, with years of life lost. Burdens attributable to exposures from published functions, not forecasts for individuals. Each band's mortality relative to the start goes to the population model's `mortality_factor`.

## How it works

Deaths by zone and age band each year attributable to heat and cold, prevented by walking and cycling, and attributable to up to two other exposures, with years of life lost and saved (remaining life expectancy by age, `life_expectancy`; WHO's world life table by default). Baseline deaths are the population model's (`deaths`), or people × `death_rates`.

*Heat and cold*: the step's days by mean temperature (`days`, [`input/weather`](../../nodes/input-weather/)'s `days_by_temperature`) on a temperature–mortality curve (`curve`): each day's attributable fraction 1 − 1/RR, heat above the temperature of minimum mortality, cold below, deaths spread evenly over the days. A curve by percentiles is placed on the place's climate (`baseline_days`, [`input/weather`](../../nodes/input-weather/)'s days of its `baseline_period`; or else a daily table, `baseline_temperatures`; or else the first step's days) at every quarter percentile, staying linear in the percentile between its knots; built in: Gasparrini et al.'s (2015) 13 countries pooled (the default) and Australia, each derived from their attributable fractions by percentile band. Each zone's days are warmer by `local_warming` × `local_scale` (the urban heat island; 0.3 or so for a land surface's anomaly), less its mean over people at the start. The curve is held in °C as the climate warms (`adaptation` 0) or moves up by a share of the last ten years' warming over the baseline's mean. `cold_scale` and `heat_scale` span the source's interval. Over a place's own baseline, any curve by percentiles gives its source's fractions: what changes them is a warmer or cooler period, and local warming.

*Walking and cycling*: minutes a week per person of the functions' ages (`walking`, `cycling`; or `walking_minutes`, `cycling_minutes`), WHO HEAT's linear relative risks with their caps; deaths prevented = deaths × (1 − RR). *Other exposures*: `exposure` with `exposure_function` (PM2.5, NO2, or a file's), and `exposure_2` with `exposure_2_function` (PM₂.₅ and NO₂ from the air quality models together; `exposure_2_scale` below 1 allows for their deaths' overlap), deaths × (RR − 1) ÷ RR for each function's ages.

`mortality_factor`, each band's mortality relative to the start ((1 − A₀) ÷ (1 − A) for heat, cold and the exposure's attributable share A, times activity's relative risk over the start's), goes to [`population/zonal_cohort`](../../nodes/population-zonal-cohort/)'s `mortality_factor` (delayed): warming that adds heat deaths, or a shift to cycling that prevents them, reaches the population.

A function's ages take an open band's deaths within them (a stationary population's), not the whole band. Checked: HEAT's worked assessment of Dutch cycling by age row by row; the built-in curves give back Gasparrini et al.'s fractions by band, on evenly spread and bunched temperatures; through the engine, cold and heat by hand from a year of two temperatures, Australia's bands on a year's own percentiles, HEAT's reference doses, adaptation, and the loop to the population model.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones where people live. |
| `global` | global layer | Run-wide values. |
| `people` | \[f64; 11\] on zones | People by age band (`bands`): a population model's ages, or a Census's. |
| `deaths` | \[f64; 11\] on zones | Deaths in the step by age band, from every cause (the population model's `deaths`). Missing: people × `death_rates`. |
| `days` | \[f64; 200\] on global | Days in the step by mean temperature (input/weather's `days_by_temperature`). Unconnected: no heat or cold. |
| `baseline_days` | \[f64; 200\] on global | The place's days over the curve's baseline period by mean temperature (input/weather's `baseline_days`): a curve by percentiles is placed on them, and their mean is adaptation's reference. Unconnected or empty: `baseline_temperatures`, or else the first step's days. |
| `local_warming` | f64 on zones | How much warmer each zone's days are than the temperatures given, °C (the urban heat island): times `local_scale`, less its mean over people at the start with `local_reference`. |
| `walking` | f64 on zones | Minutes walked a week per person of the walking function's ages, for travel and leisure. |
| `cycling` | f64 on zones | Minutes cycled a week per person of the cycling function's ages. |
| `exposure` | f64 on zones | The exposure `exposure_function` takes (an annual mean of PM2.5, say). |
| `exposure_2` | f64 on zones | A second exposure, for `exposure_2_function` (NO2's annual mean beside PM2.5's, say). |

## Outputs

| Port | Carries | |
|---|---|---|
| `by_age` | \[f64; 11\] on zones | Net attributable deaths by age band: heat, cold and the exposures, less walking and cycling. |
| `mortality_factor` | \[f64; 11\] on zones | Each band's mortality relative to the start, (1 − A₀) ÷ (1 − A) × R ÷ R₀: A the share of its deaths attributable to heat, cold and the exposures, R its relative risk from walking and cycling (to the population model's `mortality_factor`, delayed). |
| `heat_fraction` | f64 on global | Share of deaths attributable to heat, everywhere. |
| `cold_fraction` | f64 on global | Share of deaths attributable to cold, everywhere. |
| `heat_deaths` | f64 on zones | Deaths attributable to heat in the step. |
| `cold_deaths` | f64 on zones | Deaths attributable to cold in the step. |
| `walking_prevented` | f64 on zones | Deaths walking prevents in the step. |
| `cycling_prevented` | f64 on zones | Deaths cycling prevents in the step. |
| `exposure_deaths` | f64 on zones | Deaths attributable to the exposure (`exposure_function`) in the step. |
| `net_deaths` | f64 on zones | Deaths attributable to heat, cold and the exposures, less those walking and cycling prevent. |
| `deaths` | f64 on zones | Deaths in the step from every cause, the baseline (the population model's, or people × `death_rates`). |
| `years_lost` | f64 on zones | Years of life lost to the deaths attributable to heat, cold and the exposures. |
| `years_saved` | f64 on zones | Years of life walking and cycling save. |
| `exposure_2_deaths` | f64 on zones | Deaths attributable to the second exposure (`exposure_2_function`) in the step. |
| `heat_total` | f64 on global | Deaths attributable to heat in the step, everywhere. |
| `cold_total` | f64 on global | Deaths attributable to cold in the step, everywhere. |
| `walking_total` | f64 on global | Deaths walking prevents in the step, everywhere. |
| `cycling_total` | f64 on global | Deaths cycling prevents in the step, everywhere. |
| `exposure_total` | f64 on global | Deaths attributable to the exposure in the step, everywhere. |
| `deaths_total` | f64 on global | Deaths in the step, everywhere. |
| `years_lost_total` | f64 on global | Years of life lost to heat, cold and the exposures, everywhere. |
| `years_saved_total` | f64 on global | Years of life walking and cycling save, everywhere. |
| `minimum_temperature` | f64 on global | The temperature of minimum mortality now, °C (NaN without days). |
| `exposure_2_total` | f64 on global | Deaths attributable to the second exposure in the step, everywhere. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `adaptation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The share of the warming since the baseline (the last ten years' mean temperature over the baseline's) by which the curve moves up: 0, none (the curve held in °C); 1, full. |
| `bands` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The age bands of `people` and `deaths` by their lower edges, the last open (default: the Census's). |
| `baseline_temperatures` |  | Where `baseline_days` isn't connected or is empty: a daily table (CSV: date, tmax, tmin; as input/weather reads) of the place's temperatures over the curve's baseline period, which places a curve by percentiles and is adaptation's reference. Empty: the first step's days. |
| `baseline_years` |  | The years of the baseline table to use, 'from-to' (1988-2009). Empty: all of it. |
| `cold_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies the curve's log relative risk below the minimum (an uncertain parameter spanning the source's interval). |
| `curve` | `gasparrini_2015_all` | The temperature–mortality curve: built in (gasparrini\_2015\_all, gasparrini\_2015\_australia) or 'file.ron#name' beside the graph. |
| `cycling_function` | `cycling_mortality` | The exposure–response function for cycling's minutes a week (empty: none). |
| `cycling_minutes` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Minutes cycled a week per person where `cycling` isn't connected. (min/week) |
| `cycling_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies cycling's reduction in risk, 1 − RR, before its cap. |
| `death_rates` | see the app | Deaths a year per person by age, where `deaths` isn't connected: `ages = rate` separated by commas. |
| `exposure_2_function` |  | The exposure–response function for `exposure_2` (empty: none). Deaths attributed to two pollutants may overlap: WHO's and COMEAP's reviews suggest counting part of NO2's beside PM2.5's (`exposure_2_scale`). |
| `exposure_2_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies the second exposure function's effect. |
| `exposure_function` |  | The exposure–response function for `exposure` (pm25\_mortality, no2\_mortality, or 'file.ron#name'; empty: none). A function of deaths, not of a share affected. |
| `exposure_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies the exposure function's effect (its log relative risk, or RR − 1). |
| `heat_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies the curve's log relative risk above the minimum. |
| `life_expectancy` | see the app | Remaining life expectancy at exact ages, for years of life lost: `age = years`, linear between them, held beyond. |
| `local_reference` | `start_mean` | Local warming relative to its mean over people at the start (the curve's temperatures are the city's as a whole), or as given (relative to the station's surroundings). One of `start_mean`, `none`. |
| `local_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies `local_warming` (to take a land-surface temperature anomaly to air temperature, below 1). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `walking_function` | `walking_mortality` | The exposure–response function for walking's minutes a week (built in or 'file.ron#name'; empty: none). |
| `walking_minutes` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Minutes walked a week per person where `walking` isn't connected. (min/week) |
| `walking_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies walking's reduction in risk, 1 − RR, before its cap. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
