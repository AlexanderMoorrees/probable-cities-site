---
title: "Census regions"
description: "SA2-like zones of a generated city: its SA1s joined by their SA2, with residents at the 2011, 2016 and 2021 Censuses and occupied dwellings by structure (the Time Series Profile's columns: earlier…"
editUrl: false
---

`city/census_regions`

SA2-like zones of a generated city: its SA1s joined by their SA2, with residents at the 2011, 2016 and 2021 Censuses and occupied dwellings by structure (the Time Series Profile's columns: earlier ones from the district profile's growth, flats taking more of it and houses less), dwellings, and the jobs located in them (the Working Population Profile's total) when blocks with jobs are wired.

## How it works

[`city/census`](../../nodes/city-census/): SA1s of about `sa1_dwellings` (180) dwellings along a Z-order curve in each district and SA2s of about `sa2_people` (10,000) people, with the General Community Profile's tables as the table imports give them: dwellings by structure from the buildings; households by size, tenure and vehicles leaning by each zone's mix of houses and flats, then fitted so each district has its profile's shares (iterative proportional fitting); residents by age and sex; median income and rent. `districts` keeps some districts' zones (the same zones); `sa3_names` renames districts' SA3s (`Inner = Melbourne City`, for a configuration that picks out its city by SA3 name). `city/census_regions`: the SA2s with residents in 2011, 2016 and 2021 and occupied dwellings by structure in 2016 (the Time Series Profile's columns, earlier years from the profile's growth), and jobs located in them. [`city/survey`](../../nodes/city-survey/), [`city/survey_people`](../../nodes/city-survey-people/) and [`city/survey_trips`](../../nodes/city-survey-trips/): a `share` (5%) of each district's households as VISTA records (its fields and labels), drawn from the profile's cross-tables. [`city/jobs`](../../nodes/city-jobs/): each district's jobs per resident by industry, shared among its buildings by floor area and how well each use suits each industry, summed by block as CLUE gives them (`jobs`, `Total_jobs_in_block`).

## Inputs

| Port | Carries | |
|---|---|---|
| `sa1` | layer | SA1s (from [`city/census`](../../nodes/city-census/)). |
| `jobs` | layer | Blocks with their jobs (from [`city/jobs`](../../nodes/city-jobs/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `sa2` | zone layer | The SA2s (polygons). |
| `SA2_CODE21` | category on sa2 | The SA2's code. |
| `SA2_NAME21` | category on sa2 | Its name. |
| `SA3_NAME21` | category on sa2 | Its district. |
| `GCC_NAME21` | category on sa2 | The city. |
| `district` | category on sa2 | Its district. |
| `profile` | category on sa2 | Its district's profile. |
| `Tot_persons_C11_P` | f64 on sa2 | Residents in 2011 (T01). |
| `Tot_persons_C16_P` | f64 on sa2 | Residents in 2016 (T01). |
| `Tot_persons_C21_P` | f64 on sa2 | Residents in 2021 (T01). |
| `Tot_P_P` | f64 on sa2 | Residents (G01). |
| `Total_PDs_Dwellings` | f64 on sa2 | Private dwellings (G36). |
| `OPDs_Separate_house_Dwellings` | f64 on sa2 | Occupied separate houses (G36). |
| `OPDs_SD_r_t_h_th_Tot_Dwgs` | f64 on sa2 | Occupied semi-detached, terrace and townhouses (G36). |
| `OPDs_Flt_apart_Tot_Dwgs` | f64 on sa2 | Occupied flats and apartments (G36). |
| `OPDs_Tot_OPDs_Dwellings` | f64 on sa2 | Occupied private dwellings (G36). |
| `C11_Tot_Tot` | f64 on sa2 | Occupied private dwellings in 2011 (T15). |
| `C16_Se_h_Tot` | f64 on sa2 | Occupied separate houses in 2016 (T15). |
| `C16_SDRTHT_Tot_Tot` | f64 on sa2 | Occupied semi-detached, terrace and townhouses in 2016 (T15). |
| `C16_F_a_Tot_Tot` | f64 on sa2 | Occupied flats and apartments in 2016 (T15). |
| `Tot_P` | f64 on sa2 | Jobs located in it (W09). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
