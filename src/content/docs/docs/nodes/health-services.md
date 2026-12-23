---
title: "Health services"
description: "The health services each zone's people need: general practice visits, days in hospital and residential aged care places, from people by age band × use by age, and the full-time GPs, beds (at a target…"
editUrl: false
---

`health/services`

The health services each zone's people need: general practice visits, days in hospital and residential aged care places, from people by age band × use by age, and the full-time GPs, beds (at a target occupancy) and places they need. For access, use and occupancy, connect the demands to access/facilities (the catchment measure, E2SFCA) with the providers as facilities, and to planning/facilities for new capacity.

## How it works

GP visits, days in hospital (same-day stays one each) and residential aged care places by zone each year: people by age band (`people`, `bands`) × use per person by age (`gp_visits`, `hospital_days`, `aged_care`, as `ages = rate`), each band taking the mean over its years (an open band's ages weighted as a stationary population's). The GPs they need are visits ÷ `visits_per_gp`, the beds days ÷ 365 ÷ `occupancy`. The defaults are Australia's (the AIHW's GP attendances and patient days by age, 2024–25; operational residential places per 1,000 people aged 70 and over, 2025). Access, use and occupancy are [`access/facilities`](../../nodes/access-facilities/)': connect `gp_demand` to its `demand` with the GPs as facilities (full-time equivalents as capacity) for supply over need by the catchment measure (E2SFCA), `hospital_demand` with hospitals' beds for occupancy, and its `use` and `unmet_nearby` to [`planning/facilities`](../../nodes/planning-facilities/) for new clinics. For rates by sex, a node a sex.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones where people live (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `people` | \[f64; 11\] on zones | People by age band (`bands`): from a population model's ages, or a Census's. |

## Outputs

| Port | Carries | |
|---|---|---|
| `gp_visits` | f64 on zones | General practice visits a year. |
| `gp_demand` | f64 on zones | Full-time GPs the visits need. |
| `hospital_days` | f64 on zones | Days in hospital a year (same-day stays one each). |
| `hospital_demand` | f64 on zones | Hospital beds the days need at the target occupancy. |
| `aged_care_demand` | f64 on zones | Residential aged care places needed. |
| `gp_visits_total` | f64 on global | General practice visits a year, everywhere. |
| `gp_demand_total` | f64 on global | Full-time GPs needed, everywhere. |
| `hospital_days_total` | f64 on global | Days in hospital a year, everywhere. |
| `hospital_demand_total` | f64 on global | Hospital beds needed, everywhere. |
| `aged_care_total` | f64 on global | Residential aged care places needed, everywhere. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `aged_care` | `70-120 = 0.067` | Residential aged care places per person by age: `ages = places`. |
| `bands` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The age bands of `people` by their lower edges, the last open (default: the Census's, 0–4, 5–14, 15–19, …, 85+; single years: 0, 1, 2, …). |
| `gp_visits` | see the app | General practice visits a year per person by age: `ages = visits` separated by commas (ages not given: none). |
| `hospital_days` | see the app | Days in hospital a year per person by age (same-day stays one each): `ages = days`. |
| `occupancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | The share of beds filled on average that the beds needed allow for. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `visits_per_gp` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5600 | Visits a full-time GP sees in a year. (visits/yr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
