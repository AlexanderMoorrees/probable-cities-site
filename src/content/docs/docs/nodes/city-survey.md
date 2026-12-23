---
title: "Survey households"
description: "Survey-like households for a generated city, drawn from each district's profile (the travel survey's cross-tables), a share of the district's households, with VISTA's fields and labels."
editUrl: false
---

`city/survey`

Survey-like households for a generated city, drawn from each district's profile (the travel survey's cross-tables), a share of the district's households, with VISTA's fields and labels. [`city/survey_people`](../../nodes/city-survey-people/) and [`city/survey_trips`](../../nodes/city-survey-trips/) make their people and trips.

## How it works

[`city/census`](../../nodes/city-census/): SA1s of about `sa1_dwellings` (180) dwellings along a Z-order curve in each district and SA2s of about `sa2_people` (10,000) people, with the General Community Profile's tables as the table imports give them: dwellings by structure from the buildings; households by size, tenure and vehicles leaning by each zone's mix of houses and flats, then fitted so each district has its profile's shares (iterative proportional fitting); residents by age and sex; median income and rent. `districts` keeps some districts' zones (the same zones); `sa3_names` renames districts' SA3s (`Inner = Melbourne City`, for a configuration that picks out its city by SA3 name). [`city/census_regions`](../../nodes/city-census-regions/): the SA2s with residents in 2011, 2016 and 2021 and occupied dwellings by structure in 2016 (the Time Series Profile's columns, earlier years from the profile's growth), and jobs located in them. `city/survey`, [`city/survey_people`](../../nodes/city-survey-people/) and [`city/survey_trips`](../../nodes/city-survey-trips/): a `share` (5%) of each district's households as VISTA records (its fields and labels), drawn from the profile's cross-tables. [`city/jobs`](../../nodes/city-jobs/): each district's jobs per resident by industry, shared among its buildings by floor area and how well each use suits each industry, summed by block as CLUE gives them (`jobs`, `Total_jobs_in_block`).

## Inputs

| Port | Carries | |
|---|---|---|
| `sa1` | layer | SA1s with their households (from [`city/census`](../../nodes/city-census/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `households` | household layer | Survey households (records). |
| `hhid` | category on households | Household id. |
| `hhsize` | f64 on households | People. |
| `totalvehs` | f64 on households | Vehicles. |
| `dwelltype` | category on households | Dwelling type. |
| `owndwell` | category on households | Tenure. |
| `homeLGA` | category on households | The district it lives in. |
| `wdhhwgt_LGA` | f64 on households | Households it stands for. |
| `profile` | category on households | The profile it was drawn from. |
| `number` | f64 on households | Its number in its district's draws. |
| `seed` | f64 on households | The survey's seed. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `seed` | 1 | The survey's seed (its people and trips are made again from it). |
| `share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Share of the households surveyed. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
