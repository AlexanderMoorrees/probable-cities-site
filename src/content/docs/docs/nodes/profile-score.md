---
title: "Score against profiles"
description: "A generated city's districts measured as real places are measured, by the same code that learned the profiles: streets on urban land, lots, buildings and density on residential land (blocks in…"
editUrl: false
---

`profile/score`

A generated city's districts measured as real places are measured, by the same code that learned the profiles: streets on urban land, lots, buildings and density on residential land (blocks in residential zones, with half their streets), demographics from the Census-like zones. Each measure is set beside the district's own profile and the range across all the profiles' places; the report counts the measures within the range.

## How it works

[`profile/learn`](../../nodes/profile-learn/) measures places (planning zone polygons dissolved by their LGA, `name_column`) on the scorecard's 23 measures (`pc_synth::city::measures`): streets on urban mesh-block land (Boeing's orientation order, junctions per km², dead ends, street km per km², median block area), lots (median and spread, from the statewide parcels), buildings (site coverage, buildings per ha, median footprint, mean storeys, only in `buildings_in`, the LGAs whose footprints are near complete), density (people and dwellings per ha of residential mesh blocks), demographics from SA1 Census tables (household size, one-person households, children, older people, renting, separate houses, flats, vehicles, median income) and jobs per resident (SA2 place-of-work tables). It also keeps what the generators need: street bearings and block size quantiles, lot sizes by zone, footprints and storeys, land shares by mesh block category and by planning zone, the Census tables' shares, residents in 2011, 2016 and 2021, jobs by industry, suburbs' median house and unit prices, and the travel survey as weighted cross-tables (cells under 10 households merged). It writes the profile file (`path`) and gives each place's measures on its polygons.

`profile/score` measures a generated city's districts by the same code: streets on its urban blocks, lots, buildings and density on its residential blocks (each with half its streets, as mesh blocks run to the streets' middles), demographics from its Census zones (each in the district most of it lies in), jobs from its blocks. The report sets each measure beside the district's profile and the range across the profiles' places, marks those outside, and counts those within; `pc score` prints it.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Blocks with their zone and district (from [`city/planning`](../../nodes/city-planning/)). |
| `roads` | layer | Every road. |
| `lots` | layer | Lots. |
| `buildings` | layer | Buildings, with `number_of_floors_above_ground`. |
| `census` | layer | Census-like zones with their tables (from [`city/census`](../../nodes/city-census/)). |
| `hh_size` | \[f64; 6\] on census | Households by size. |
| `dwelling` | \[f64; 4\] on census | Occupied dwellings by structure. |
| `tenure` | \[f64; 4\] on census | Households by tenure. |
| `vehicles` | \[f64; 5\] on census | Households by vehicles. |
| `males` | \[f64; 11\] on census | Males by age band. |
| `females` | \[f64; 11\] on census | Females by age band. |
| `dwellings` | f64 on census | Private dwellings. |
| `income` | f64 on census | Median weekly household income. |
| `jobs` | layer | Blocks with the jobs located in them (from [`city/jobs`](../../nodes/city-jobs/)). |
| `total_jobs` | f64 on jobs | Jobs in each. |

## Outputs

| Port | Carries | |
|---|---|---|
| `scores` | layer | The districts and their measures (one row each). |
| `district` | category on scores | The district. |
| `within` | f64 on scores | Measures within the range across the profiles' places. |
| `measured` | f64 on scores | Measures that could be taken. |
| `orientation_order` | f64 on scores | Boeing's orientation order of street bearings: 0 spread evenly, 1 a perfect grid |
| `intersections_per_km2` | f64 on scores | intersections (three or more ways meeting, those within 15 m counted once) per km² of urban land |
| `dead_end_share` | f64 on scores | dead ends as a share of intersections and dead ends |
| `street_km_per_km2` | f64 on scores | street length per km² of urban land |
| `block_ha_median` | f64 on scores | median block (a face of the street network, 0.1 to 100 ha) on residential land |
| `lot_m2_median` | f64 on scores | median residential lot (100 to 10,000 m²) |
| `lot_m2_spread` | f64 on scores | residential lots' upper quartile over their lower quartile |
| `building_coverage` | f64 on scores | building footprints as a share of residential land |
| `buildings_per_ha` | f64 on scores | buildings per hectare of residential land |
| `footprint_m2_median` | f64 on scores | median footprint of buildings on residential land |
| `storeys_mean` | f64 on scores | mean storeys of buildings on residential land whose storeys are known |
| `persons_per_ha` | f64 on scores | residents per hectare of residential land |
| `dwellings_per_ha` | f64 on scores | private dwellings per hectare of residential land |
| `household_size` | f64 on scores | people per household |
| `one_person_share` | f64 on scores | households of one person |
| `children_share` | f64 on scores | residents aged 0 to 14 |
| `older_share` | f64 on scores | residents aged 65 or more |
| `renting_share` | f64 on scores | households renting |
| `separate_house_share` | f64 on scores | occupied dwellings that are separate houses |
| `flat_share` | f64 on scores | occupied dwellings that are flats or apartments |
| `vehicles_per_household` | f64 on scores | vehicles per household (4 or more counted as 4) |
| `household_income_weekly` | f64 on scores | median weekly household income (zones' medians, weighted by households) |
| `jobs_per_resident` | f64 on scores | jobs located in the place per resident |

## Parameters

| Parameter | Default | |
|---|---|---|
| `half_street` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Half a local street's reserve, counted with the blocks either side (as mesh blocks run to the street's middle). (m) |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
