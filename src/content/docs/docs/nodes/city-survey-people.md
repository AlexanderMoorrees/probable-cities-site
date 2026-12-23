---
title: "Survey people"
description: "The people of survey-like households, with VISTA's fields and labels: made again from the households' profile and number, so they match."
editUrl: false
---

`city/survey_people`

The people of survey-like households, with VISTA's fields and labels: made again from the households' profile and number, so they match.

## How it works

[`city/census`](../../nodes/city-census/): SA1s of about `sa1_dwellings` (180) dwellings along a Z-order curve in each district and SA2s of about `sa2_people` (10,000) people, with the General Community Profile's tables as the table imports give them: dwellings by structure from the buildings; households by size, tenure and vehicles leaning by each zone's mix of houses and flats, then fitted so each district has its profile's shares (iterative proportional fitting); residents by age and sex; median income and rent. `districts` keeps some districts' zones (the same zones); `sa3_names` renames districts' SA3s (`Inner = Melbourne City`, for a configuration that picks out its city by SA3 name). [`city/census_regions`](../../nodes/city-census-regions/): the SA2s with residents in 2011, 2016 and 2021 and occupied dwellings by structure in 2016 (the Time Series Profile's columns, earlier years from the profile's growth), and jobs located in them. [`city/survey`](../../nodes/city-survey/), `city/survey_people` and [`city/survey_trips`](../../nodes/city-survey-trips/): a `share` (5%) of each district's households as VISTA records (its fields and labels), drawn from the profile's cross-tables. [`city/jobs`](../../nodes/city-jobs/): each district's jobs per resident by industry, shared among its buildings by floor area and how well each use suits each industry, summed by block as CLUE gives them (`jobs`, `Total_jobs_in_block`).

## Inputs

| Port | Carries | |
|---|---|---|
| `households` | layer | Survey households (from [`city/survey`](../../nodes/city-survey/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `people` | person layer | Survey people (records). |
| `persid` | category on people | Person id. |
| `hhid` | category on people | Their household's id. |
| `persno` | f64 on people | Their number in the household. |
| `age` | f64 on people | Age. |
| `sex` | category on people | M or F. |
| `relationship` | category on people | To the household's reference person. |
| `carlicence` | category on people | Car licence. |
| `anywork` | category on people | Y if they work. |
| `wdperswgt_LGA` | f64 on people | People they stand for. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
