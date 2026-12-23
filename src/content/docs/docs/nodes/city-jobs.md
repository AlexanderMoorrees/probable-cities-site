---
title: "Jobs"
description: "Jobs in a generated city: each district's profile's jobs per resident, by industry, shared among its buildings by floor area and how well each use suits each industry (manufacturing in sheds, retail…"
editUrl: false
---

`city/jobs`

Jobs in a generated city: each district's profile's jobs per resident, by industry, shared among its buildings by floor area and how well each use suits each industry (manufacturing in sheds, retail in shops, education in schools, a little of most at home), and summed by block as the City of Melbourne's blocks hold them (CLUE).

## How it works

[`city/census`](../../nodes/city-census/): SA1s of about `sa1_dwellings` (180) dwellings along a Z-order curve in each district and SA2s of about `sa2_people` (10,000) people, with the General Community Profile's tables as the table imports give them: dwellings by structure from the buildings; households by size, tenure and vehicles leaning by each zone's mix of houses and flats, then fitted so each district has its profile's shares (iterative proportional fitting); residents by age and sex; median income and rent. `districts` keeps some districts' zones (the same zones); `sa3_names` renames districts' SA3s (`Inner = Melbourne City`, for a configuration that picks out its city by SA3 name). [`city/census_regions`](../../nodes/city-census-regions/): the SA2s with residents in 2011, 2016 and 2021 and occupied dwellings by structure in 2016 (the Time Series Profile's columns, earlier years from the profile's growth), and jobs located in them. [`city/survey`](../../nodes/city-survey/), [`city/survey_people`](../../nodes/city-survey-people/) and [`city/survey_trips`](../../nodes/city-survey-trips/): a `share` (5%) of each district's households as VISTA records (its fields and labels), drawn from the profile's cross-tables. `city/jobs`: each district's jobs per resident by industry, shared among its buildings by floor area and how well each use suits each industry, summed by block as CLUE gives them (`jobs`, `Total_jobs_in_block`).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Blocks with their district (from [`city/planning`](../../nodes/city-planning/)). |
| `buildings` | layer | Buildings with `floor_area` and `predominant_space_use` (from [`city/buildings`](../../nodes/city-buildings/)). |
| `sa1` | layer | SA1s with their residents (from [`city/census`](../../nodes/city-census/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `blocks` | zone layer | Blocks with their jobs (polygons). |
| `block_id` | f64 on blocks | The block's number. |
| `jobs` | \[f64; 19\] on blocks | Jobs by industry (the 19 ANZSIC divisions). |
| `Total_jobs_in_block` | f64 on blocks | Jobs in the block. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `districts` |  | Only these districts' blocks (names separated by commas; empty: every district's). |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
