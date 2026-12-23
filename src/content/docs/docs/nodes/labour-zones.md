---
title: "Labour by zone"
description: "Residents' labour force, employment and unemployment by zone each year, from the region's rates (from the labour market)."
editUrl: false
---

`labour/zones`

Residents' labour force, employment and unemployment by zone each year, from the region's rates (from the labour market). A zone's participation follows its people's ages (participation by age and sex); its unemployment its ages (unemployment by age) and its access to jobs relative to the region's (spatial mismatch: (access ÷ the region's geometric mean, weighted by labour force)^−`accessibility_elasticity`, about 0.05); both keep each zone's own difference at the start where its rates then are given (e.g. the Census's), set at the first step its people, the region's rate and the connected inputs are known (a zone's unemployment factor at least a quarter of what its ages and access give). The zones add up to the region's rates. Participation by age applies its 65-and-over rates to every older band.

## How it works

Residents' labour force, employment and unemployment by zone each year, from the region's rates: participation by each zone's ages (without them, 60.8%), unemployment by its ages and its access to jobs (`accessibility`: × (access ÷ the region's mean)^−0.05) relative to the region's, each keeping the zone's own difference at the start where its rates are given (`initial_unemployment`, `initial_participation`, e.g. the Census's); the zones add up to the region. Against the Small Area Labour Markets' smoothed rates in Greater Melbourne 2011–2021, ages alone place unemployment's changes about as well as holding each SA2's 2011 rate relative to the region's.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `population_by_age` | \[f64; 11\] on zones | People by age band (`population_bands`) in each zone (the population model's ages). Unconnected: `working_age`, every zone at the same participation (60.8%, the ILO's world rate, or the region's). |
| `working_age` | f64 on zones | People aged 15 and over in each zone, when `population_by_age` isn't connected. |
| `accessibility` | f64 on zones | Each zone's access to jobs (jobs within reach, from an accessibility model; delayed): unemployment is lower where it is higher than the region's mean. Unconnected: no effect. Connected: the zones' own factors wait until it is known. |
| `initial_unemployment` | f64 on zones | Each zone's unemployment rate at the start (e.g. the Census's): the difference from what its ages and access give stays. Unconnected or missing for a zone: none there. |
| `initial_participation` | f64 on zones | Each zone's participation at the start (e.g. the Census's), kept as for unemployment. |
| `unemployment_rate` | f64 on global | The region's unemployment rate (the labour market's). |
| `participation_rate` | f64 on global | The region's participation, people aged 15 and over (the labour market's). Unconnected: what the zones' ages give (or 60.8% without them), with each zone's own factor. |

## Outputs

| Port | Carries | |
|---|---|---|
| `labour_force` | f64 on zones | Residents employed or looking for work now. |
| `employed` | f64 on zones | Residents employed now. |
| `unemployed` | f64 on zones | Residents looking for work now. |
| `unemployment_rate` | f64 on zones | Unemployed ÷ labour force now (NaN where there is none). |
| `participation_rate` | f64 on zones | Labour force ÷ residents aged 15 and over now (NaN where there are none). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `accessibility_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Unemployment's fall per unit rise in the log of a zone's access to jobs relative to the region's mean. |
| `participation_female` | `{"0-14":0,"15-24":0.348,"25-54":0.641,"55-64":0.487,"65+":0.148}` | Participation by age band, women. |
| `participation_male` | `{"0-14":0,"15-24":0.495,"25-54":0.92,"55-64":0.742,"65+":0.286}` | Participation by age band, men (the age profile; the region's rate sets the level). |
| `population_bands` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The age bands of `population_by_age` by their lower edges, the last open. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `unemployment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0487 | The region's unemployment rate when `unemployment_rate` isn't connected. |
| `unemployment_by_age` | `{"0-14":0,"15-24":2.543,"25-54":0.741,"55-64":0.741,"65+":0.741}` | Unemployment by age band relative to all ages' (the age profile; the region's rate sets the level). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
