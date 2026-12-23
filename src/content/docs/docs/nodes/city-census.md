---
title: "Census zones"
description: "Census-like zones for a generated city: its blocks grouped into SA1s of about 'sa1_dwellings' dwellings, and those into SA2s of about 'sa2_people' people, with the Census 2021 tables the…"
editUrl: false
---

`city/census`

Census-like zones for a generated city: its blocks grouped into SA1s of about `sa1_dwellings` dwellings, and those into SA2s of about `sa2_people` people, with the Census 2021 tables the configurations read (the General Community Profile's columns and vectors as the table imports give them): dwellings by structure from the buildings, and households by size, tenure and vehicles, residents by age and sex, median income and rent from the district's profile, leaning by each zone's mix of houses and flats (flats hold smaller households, rent more, have fewer cars).

## How it works

`city/census`: SA1s of about `sa1_dwellings` (180) dwellings along a Z-order curve in each district and SA2s of about `sa2_people` (10,000) people, with the General Community Profile's tables as the table imports give them: dwellings by structure from the buildings; households by size, tenure and vehicles leaning by each zone's mix of houses and flats, then fitted so each district has its profile's shares (iterative proportional fitting); residents by age and sex; median income and rent. `districts` keeps some districts' zones (the same zones); `sa3_names` renames districts' SA3s (`Inner = Melbourne City`, for a configuration that picks out its city by SA3 name). [`city/census_regions`](../../nodes/city-census-regions/): the SA2s with residents in 2011, 2016 and 2021 and occupied dwellings by structure in 2016 (the Time Series Profile's columns, earlier years from the profile's growth), and jobs located in them. [`city/survey`](../../nodes/city-survey/), [`city/survey_people`](../../nodes/city-survey-people/) and [`city/survey_trips`](../../nodes/city-survey-trips/): a `share` (5%) of each district's households as VISTA records (its fields and labels), drawn from the profile's cross-tables. [`city/jobs`](../../nodes/city-jobs/): each district's jobs per resident by industry, shared among its buildings by floor area and how well each use suits each industry, summed by block as CLUE gives them (`jobs`, `Total_jobs_in_block`).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Blocks with their zone and district (from [`city/planning`](../../nodes/city-planning/)). |
| `buildings` | layer | Buildings with `dwellings` and `typology` (from [`city/buildings`](../../nodes/city-buildings/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `sa1` | zone layer | The SA1s (polygons). |
| `SA1_CODE21` | category on sa1 | The SA1's code. |
| `SA2_CODE21` | category on sa1 | Its SA2's code. |
| `SA2_NAME21` | category on sa1 | Its SA2's name. |
| `SA3_NAME21` | category on sa1 | Its district (or the name `sa3_names` gives it). |
| `district` | category on sa1 | Its district. |
| `profile` | category on sa1 | Its district's profile. |
| `hh_size` | \[f64; 6\] on sa1 | Households of 1 to 6 or more usual residents (G35). |
| `dwelling` | \[f64; 4\] on sa1 | Occupied private dwellings: separate house, semi-detached, flat, other (G36). |
| `tenure` | \[f64; 4\] on sa1 | Households owning outright, with a mortgage, renting, other (G37). |
| `vehicles` | \[f64; 5\] on sa1 | Households with 0 to 4 or more vehicles (G34). |
| `males` | \[f64; 11\] on sa1 | Males by the Census's 11 age bands (G01). |
| `females` | \[f64; 11\] on sa1 | Females by age band (G01). |
| `age` | \[f64; 11\] on sa1 | Residents by age band (G01). |
| `Age_0_4_yr_P` | f64 on sa1 | Residents aged 0 to 4 (G01): children of early learning age. |
| `Age_5_14_yr_P` | f64 on sa1 | Residents aged 5 to 14 (G01): children of school age. |
| `Total_PDs_Dwellings` | f64 on sa1 | Private dwellings (G36). |
| `OPDs_Separate_house_Dwellings` | f64 on sa1 | Occupied separate houses (G36). |
| `OPDs_SD_r_t_h_th_Tot_Dwgs` | f64 on sa1 | Occupied semi-detached, terrace and townhouses (G36). |
| `OPDs_Flt_apart_Tot_Dwgs` | f64 on sa1 | Occupied flats and apartments (G36). |
| `OPDs_Other_dwelling_Tot_Dwgs` | f64 on sa1 | Occupied other dwellings (G36). |
| `OPDs_Tot_OPDs_Dwellings` | f64 on sa1 | Occupied private dwellings (G36). |
| `Tot_P_P` | f64 on sa1 | Residents (G01). |
| `Average_household_size` | f64 on sa1 | People per household (G02). |
| `Median_tot_hhd_inc_weekly` | f64 on sa1 | Median weekly household income, $ (G02). |
| `Median_rent_weekly` | f64 on sa1 | Median weekly rent, $ (G02). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `districts` |  | Only these districts' SA1s (names separated by commas; empty: every district's). They are the same zones as when all are made. |
| `half_street` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Half a street's reserve, joined to the blocks either side so zones meet. (m) |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `sa1_dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 180 | Dwellings in an SA1. |
| `sa2_people` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10000 | People in an SA2. |
| `sa3_names` |  | SA3 names for districts, `district = name; ...` (for a configuration that picks out its city by SA3 name); otherwise a district's SA3 name is its own. |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
