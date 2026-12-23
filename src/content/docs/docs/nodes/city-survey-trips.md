---
title: "Survey trips"
description: "The trips of survey-like households' people, with VISTA's fields and labels: chains of purposes, start times, distances and modes from the profile's survey tables, made again from the households'…"
editUrl: false
---

`city/survey_trips`

The trips of survey-like households' people, with VISTA's fields and labels: chains of purposes, start times, distances and modes from the profile's survey tables, made again from the households' profile and number.

## How it works

[`city/census`](../../nodes/city-census/): SA1s of about `sa1_dwellings` (180) dwellings along a Z-order curve in each district and SA2s of about `sa2_people` (10,000) people, with the General Community Profile's tables as the table imports give them: dwellings by structure from the buildings; households by size, tenure and vehicles leaning by each zone's mix of houses and flats, then fitted so each district has its profile's shares (iterative proportional fitting); residents by age and sex; median income and rent. `districts` keeps some districts' zones (the same zones); `sa3_names` renames districts' SA3s (`Inner = Melbourne City`, for a configuration that picks out its city by SA3 name). [`city/census_regions`](../../nodes/city-census-regions/): the SA2s with residents in 2011, 2016 and 2021 and occupied dwellings by structure in 2016 (the Time Series Profile's columns, earlier years from the profile's growth), and jobs located in them. [`city/survey`](../../nodes/city-survey/), [`city/survey_people`](../../nodes/city-survey-people/) and `city/survey_trips`: a `share` (5%) of each district's households as VISTA records (its fields and labels), drawn from the profile's cross-tables. [`city/jobs`](../../nodes/city-jobs/): each district's jobs per resident by industry, shared among its buildings by floor area and how well each use suits each industry, summed by block as CLUE gives them (`jobs`, `Total_jobs_in_block`).

## Inputs

| Port | Carries | |
|---|---|---|
| `households` | layer | Survey households (from [`city/survey`](../../nodes/city-survey/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `trips` | layer | Survey trips (records). |
| `tripid` | category on trips | Trip id. |
| `persid` | category on trips | The person's id. |
| `tripno` | f64 on trips | Its number in the person's day. |
| `startime` | f64 on trips | Start, minutes after midnight. |
| `cumdist` | f64 on trips | Distance, km. |
| `destpurp1` | category on trips | Purpose at the destination. |
| `linkmode` | category on trips | Main mode. |
| `wdtripwgt_LGA` | f64 on trips | Trips it stands for. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
