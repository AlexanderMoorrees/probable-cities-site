---
title: "Learn profiles"
description: "Profiles of real places: the scorecard's measures of streets, lots, buildings, density, demographics and jobs in each place, and the targets the city generator needs (street bearings and blocks, lot…"
editUrl: false
---

`profile/learn`

Profiles of real places: the scorecard's measures of streets, lots, buildings, density, demographics and jobs in each place, and the targets the city generator needs (street bearings and blocks, lot and footprint sizes, the Census-like tables as shares, jobs by industry, and the travel survey as cross-tables), written to a profile file of aggregate statistics only. Places are the names in a column of a polygon layer (many polygons may share one); everything else joins the place a point inside it falls in. Streets are measured on urban land and the rest on residential land, both from mesh block categories.

## How it works

`profile/learn` measures places (planning zone polygons dissolved by their LGA, `name_column`) on the scorecard's 23 measures (`pc_synth::city::measures`): streets on urban mesh-block land (Boeing's orientation order, junctions per km², dead ends, street km per km², median block area), lots (median and spread, from the statewide parcels), buildings (site coverage, buildings per ha, median footprint, mean storeys, only in `buildings_in`, the LGAs whose footprints are near complete), density (people and dwellings per ha of residential mesh blocks), demographics from SA1 Census tables (household size, one-person households, children, older people, renting, separate houses, flats, vehicles, median income) and jobs per resident (SA2 place-of-work tables). It also keeps what the generators need: street bearings and block size quantiles, lot sizes by zone, footprints and storeys, land shares by mesh block category and by planning zone, the Census tables' shares, residents in 2011, 2016 and 2021, jobs by industry, suburbs' median house and unit prices, and the travel survey as weighted cross-tables (cells under 10 households merged). It writes the profile file (`path`) and gives each place's measures on its polygons.

[`profile/score`](../../nodes/profile-score/) measures a generated city's districts by the same code: streets on its urban blocks, lots, buildings and density on its residential blocks (each with half its streets, as mesh blocks run to the streets' middles), demographics from its Census zones (each in the district most of it lies in), jobs from its blocks. The report sets each measure beside the district's profile and the range across the profiles' places, marks those outside, and counts those within; `pc score` prints it.

## Inputs

| Port | Carries | |
|---|---|---|
| `places` | layer | Polygons with the place each is part of (planning zones, with their LGA, district or municipality). |
| `mesh_blocks` | layer | Mesh blocks with their category: where land is urban and residential. |
| `streets` | layer | Streets (lines). |
| `lots` | layer | Lots (polygons). |
| `buildings` | layer | Building footprints (polygons). |
| `zones` | layer | Census zones (SA1s, US block groups) with their tables. |
| `hh_size` | \[f64; 6\] on zones | Households of 1 to 6 or more people (G35). |
| `dwelling` | \[f64; 4\] on zones | Occupied dwellings: separate house, semi-detached, flat, other (G36). |
| `tenure` | \[f64; 4\] on zones | Households owning, buying, renting, other (G37). |
| `vehicles` | \[f64; 5\] on zones | Households with 0 to 4 or more vehicles (G34). |
| `males` | \[f64; 11\] on zones | Males by the Census's 11 age bands (G01). |
| `females` | \[f64; 11\] on zones | Females by age band (G01). |
| `dwellings` | f64 on zones | Private dwellings, occupied or not. |
| `income` | f64 on zones | Median weekly household income. |
| `workplaces` | layer | Zones with the jobs located in them (SA2s, US tracts). |
| `history` | layer | Zones with residents at earlier Censuses (SA2s, US tracts). |
| `persons_2011` | f64 on history | Residents in 2011. |
| `persons_2016` | f64 on history | Residents in 2016. |
| `persons_2021` | f64 on history | Residents in 2021. |
| `localities` | layer | Suburbs with their median sale prices. |
| `house_price` | f64 on localities | Median house price, $. |
| `unit_price` | f64 on localities | Median unit and apartment price, $. |
| `amenities` | layer | Facilities (points) with their kind (OpenStreetMap's amenities): their numbers per 1,000 residents by kind, for the generated city's facilities. |
| `households` | layer | Survey households (VISTA, the US NHTS). |
| `people` | layer | Survey people. |
| `trips` | layer | Survey trips. |

## Outputs

| Port | Carries | |
|---|---|---|
| `orientation_order` | f64 on places | Boeing's orientation order of street bearings: 0 spread evenly, 1 a perfect grid |
| `intersections_per_km2` | f64 on places | intersections (three or more ways meeting, those within 15 m counted once) per km² of urban land |
| `dead_end_share` | f64 on places | dead ends as a share of intersections and dead ends |
| `street_km_per_km2` | f64 on places | street length per km² of urban land |
| `block_ha_median` | f64 on places | median block (a face of the street network, 0.1 to 100 ha) on residential land |
| `lot_m2_median` | f64 on places | median residential lot (100 to 10,000 m²) |
| `lot_m2_spread` | f64 on places | residential lots' upper quartile over their lower quartile |
| `building_coverage` | f64 on places | building footprints as a share of residential land |
| `buildings_per_ha` | f64 on places | buildings per hectare of residential land |
| `footprint_m2_median` | f64 on places | median footprint of buildings on residential land |
| `storeys_mean` | f64 on places | mean storeys of buildings on residential land whose storeys are known |
| `persons_per_ha` | f64 on places | residents per hectare of residential land |
| `dwellings_per_ha` | f64 on places | private dwellings per hectare of residential land |
| `household_size` | f64 on places | people per household |
| `one_person_share` | f64 on places | households of one person |
| `children_share` | f64 on places | residents aged 0 to 14 |
| `older_share` | f64 on places | residents aged 65 or more |
| `renting_share` | f64 on places | households renting |
| `separate_house_share` | f64 on places | occupied dwellings that are separate houses |
| `flat_share` | f64 on places | occupied dwellings that are flats or apartments |
| `vehicles_per_household` | f64 on places | vehicles per household (4 or more counted as 4) |
| `household_income_weekly` | f64 on places | median weekly household income (zones' medians, weighted by households) |
| `jobs_per_resident` | f64 on places | jobs located in the place per resident |

## Parameters

| Parameter | Default | |
|---|---|---|
| `aliases` | `MORELAND = MERRI-BEK` | Other names for places in the survey (old = new; semicolon-separated). |
| `amenity_column` | `kind` | The amenities' column naming each one's kind. |
| `buildings_in` |  | Places whose building footprints are near complete enough to measure (comma-separated); empty for all. |
| `category_column` | `MB_CAT26` | The mesh blocks' category column. |
| `description` |  | What the places are, for the profile file. |
| `industries` | see the app | The industries of the jobs, in order (semicolon-separated). |
| `jobs_parts` | `19` | How many industries each jobs input holds, when tables split them ("8, 11": inputs `jobs` and `jobs_2`). |
| `name_column` | `LGA` | The places layer's column naming each polygon's place. |
| `path` |  | Where to write the profile file (relative to the graph); empty for none. |
| `price_year` | 2021 | The year of the prices. |
| `residential` | `Residential` | The category of residential land. |
| `sources` |  | The data's sources and licences (semicolon-separated), for the profile file. |
| `storeys_column` | `building:levels` | The buildings' column with their storeys (text or numbers; empty for none). |
| `survey_columns` | see the app | The survey's columns: households (id, place, weight, size, dwelling, tenure, vehicles); people (id, household, age, sex, relationship, licence, works Y/N, weight); trips (person, number, start minutes, km, purpose, mode). |
| `survey_labels` | `Self, Spouse, At or Go Home` | The survey's labels for the reference person, a partner and going home. |
| `urban` | see the app | Categories of urban land (where streets are measured). |
| `zone_column` | `ZONE_CODE` | The places layer's column with each polygon's planning zone (lots by zone); empty for none. |
