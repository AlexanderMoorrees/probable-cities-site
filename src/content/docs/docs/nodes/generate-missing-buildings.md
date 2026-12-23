---
title: "Add missing buildings"
description: "Parcels that should hold a building (their use is one of 'uses', or they have dwellings) but have no building on them get one: the parcel shrunk about its centre to the site coverage, or a point at…"
editUrl: false
---

`generate/missing_buildings`

Parcels that should hold a building (their use is one of `uses`, or they have dwellings) but have no building on them get one: the parcel shrunk about its centre to the site coverage, or a point at its centre if the buildings are points. Gives every building, existing and generated, with a provenance column and the parcel each is on.

## How it works

Parcels that should hold a building (their use is one of `uses`, or they have dwellings), within an optional area, but have none get one: the parcel shrunk about its centre to the site `coverage`, or a point for point buildings. Gives every building, given and generated, with `provenance` (0, 2), the parcel each is on and its use, and chosen columns carried over.

## Inputs

| Port | Carries | |
|---|---|---|
| `parcels` | parcel layer | The parcels (polygons). |
| `buildings` | building layer | The buildings there are (footprints or points), in the parcels' coordinates. |
| `within` | layer | Polygons to keep to (a suburb, say): only the parcels and buildings whose centre is inside one. Without it, all of them. |
| `use` | category on parcels | Each parcel's use (for `uses`). |
| `dwellings` | f64 on parcels | Each parcel's dwellings, where known: parcels with any should hold a building. |

## Outputs

| Port | Carries | |
|---|---|---|
| `all_buildings` | building layer | Every building: those given, then the generated ones. |
| `provenance` | u8 on all\_buildings | 0 given, 2 generated. |
| `parcel` | f64 on all\_buildings | The parcel it's on (row of the parcels; NaN if on none). |
| `parcel_use` | category on all\_buildings | That parcel's use. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `copy_categories` |  | The buildings' category columns to carry over (generated buildings: missing). |
| `copy_numbers` |  | The buildings' number columns to carry over (generated buildings: missing). |
| `coverage` | 0.5 | The share of a parcel a generated footprint covers. |
| `uses` |  | Parcel uses that should hold a building, separated by '\|' (e.g. `House/Townhouse \| Residential Apartment`). Empty: only parcels with dwellings. |
