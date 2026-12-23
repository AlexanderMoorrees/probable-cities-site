---
title: "Air quality (intake fraction)"
description: "Annual NO₂ and PM₂.₅ by zone: a regional background plus local emissions' contribution, by Apte et al.'s intraurban intake fractions (2012: a city's people inhale a share of its ground-level…"
editUrl: false
---

`air/intake_fraction`

Annual NO₂ and PM₂.₅ by zone: a regional background plus local emissions' contribution, by Apte et al.'s intraurban intake fractions (2012: a city's people inhale a share of its ground-level emissions that rises with its linear population density and falls with dilution) with a box model by zone, so people where emissions are dense breathe more. NO₂ from NOx by Romberg et al.'s relation. Population-weighted exposure for health/impacts.

## How it works

NO₂ and PM₂.₅ by zone: background (`background_no2`, `background_pm25`, or inputs) plus local emissions' contribution. Apte et al.'s reduced-form intake fraction on the built-up zones' people and area (`urban_density`) and `dilution_rate` gives the people's mean increment; each zone adds its neighbourhood's departure from the city's even spread, `(Σe ÷ Σa − E ÷ A) × box_length ÷ DR` over the zones within half of `box_length`, never below zero; NOx to NO₂ by Romberg's relation from the background's NOx. Population-weighted exposure, the city's intake fraction and PM₂.₅'s with the boxes, and a `group`'s exposure.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones with areas (polygons or grid cells). |
| `global` | global layer | Run-wide values. |
| `population` | f64 on zones | Residents by zone. |
| `nox` | f64 on zones | Local NOx emitted at ground level by zone, t a year as NO₂ (air/road\_emissions' `nox`, put onto zones, plus buildings' and industry's). |
| `pm25` | f64 on zones | Local primary PM₂.₅ emitted at ground level by zone, t a year (air/road\_emissions' `pm25`, wood heaters, industry). |
| `background_no2` | f64 on zones | The regional background's NO₂, µg/m³ (a series, or satellite-derived concentrations by zone). |
| `background_pm25` | f64 on zones | The regional background's PM₂.₅, µg/m³. |
| `group` | f64 on zones | A group of zones whose people's exposure to report apart (1 in it, 0 not, or a share: the lowest-income fifth, a district). Unconnected: none. |

## Outputs

| Port | Carries | |
|---|---|---|
| `no2` | f64 on zones | Annual mean NO₂, µg/m³. |
| `pm25` | f64 on zones | Annual mean PM₂.₅, µg/m³. |
| `no2_local` | f64 on zones | NO₂ from local emissions (above the background), µg/m³. |
| `pm25_local` | f64 on zones | PM₂.₅ from local emissions, µg/m³. |
| `no2_exposure` | f64 on global | Population-weighted NO₂, µg/m³. |
| `pm25_exposure` | f64 on global | Population-weighted PM₂.₅, µg/m³. |
| `intake_fraction` | f64 on global | The city's intake fraction (emissions spread evenly), ppm: grams inhaled per tonne emitted. |
| `pm25_intake_fraction` | f64 on global | PM₂.₅'s intake fraction with the zones' boxes, ppm: what the people inhale of the local emissions. |
| `linear_population_density` | f64 on global | People ÷ √(area), persons per metre. |
| `no2_group_exposure` | f64 on global | The group's population-weighted NO₂, µg/m³ (NaN without a group). |
| `pm25_group_exposure` | f64 on global | The group's population-weighted PM₂.₅, µg/m³. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `background_no2` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Background NO₂ where `background_no2` isn't connected. (µg/m³) |
| `background_pm25` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | Background PM₂.₅ where `background_pm25` isn't connected. (µg/m³) |
| `box_length` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | The length of a zone's neighbourhood box: emissions within half of it of a zone's centre make its local departure. (m) |
| `breathing_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 14.5 | A person's mean breathing rate. (m³/day) |
| `dilution_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 470 | The normalised dilution rate: wind speed averaged over the mixing height times the mixing height, its long-run harmonic mean (from a reanalysis such as ERA5 or MERRA-2). (m²/s) |
| `romberg_a` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 103 | Romberg's A, µg/m³: NO₂'s saturating part. |
| `romberg_b` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 130 | Romberg's B, µg/m³: the NOx at which half of A is reached. |
| `romberg_c` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.005 | Romberg's C: NO₂'s share of NOx beyond saturation. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `urban_density` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | Zones with at least this many people a km² make the city's built-up area and people for its intake fraction (the paper's urban land). (people/km²) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
