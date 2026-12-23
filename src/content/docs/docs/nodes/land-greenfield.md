---
title: "Greenfield development"
description: "Lays out released precincts as streets and lots, and builds houses on the lots, through the streets, lots and buildings generators wired to it."
editUrl: false
---

`land/greenfield`

Lays out released precincts as streets and lots, and builds houses on the lots, through the streets, lots and buildings generators wired to it.

## How it works

Lays out each precinct (`precincts`, polygons) in the step its `release` year falls in (or the first step, if it's earlier), in order: streets from the streets generator (joined to `roads` and to the streets laid out before it), then each block (the precinct less the streets' reserves, `reserve` 16 m) divided by the subdivision generator, with the precinct's `lot_area` as a density target where given. Lots that come back invalid, outside their block or not filling it are replaced by the block whole (none so far); a house outside its lot's envelope isn't built, and streets must be lines of finite points. Lots are built on `build_lag` (1) years after they are made plus an exponential wait (mean `build_wait` 1.5 years), by the buildings generator within a house's envelope (`house_floors` 2, `house_coverage` 0.6, `setbacks` 4.5, 1, 3 m); lots larger than `max_house_lot` (2,000 m²) aren't built on. New lots get the zone code `zone`, which must be given (GRZ1 in Victoria's growth areas; graphs saved before keep GRZ1); houses' types are the buildings generator's, or `typologies`' for the built-in one. Makes three layers: `streets`, `lots` and `houses`. The growth-area planner ([`planning/growth_areas`](../../nodes/planning-growth-areas/)) now draws its precincts as outlines (`precincts`, with designation and release years, lots and hectares), which connect straight to it.

## Inputs

| Port | Carries | |
|---|---|---|
| `precincts` | zone layer | Land to develop (polygons): growth-area precincts, from the planner or as observed. |
| `roads` | layer | Roads already there (lines), which new streets join. |
| `global` | global layer | Run-wide values. |
| `release` | f64 on precincts | Calendar year the precinct may be developed (missing: from the start). |
| `lot_area` | f64 on precincts | Mean lot area to aim for, m² (a density rule; missing: the lots generator's). |
| `street_generator` | generator | Lays out streets (unwired: a plain grid). |
| `lot_generator` | generator | Divides blocks into lots (unwired: uniform lots of `lot_area`). |
| `building_generator` | generator | Builds on lots (unwired: types by era and envelope alone). |

## Outputs

| Port | Carries | |
|---|---|---|
| `streets` | network link layer | New streets. |
| `street_length` | f64 on streets | Length, m. |
| `street_year` | f64 on streets | Year laid out. |
| `lots` | parcel layer | New lots. |
| `lot_size` | f64 on lots | Area, m². |
| `lot_year` | f64 on lots | Year made. |
| `lot_built` | u8 on lots | 1 once built on. |
| `lot_zone` | category on lots | Planning zone (`zone`). |
| `houses` | building layer | Houses built on the new lots. |
| `house_floors` | f64 on houses | Floors. |
| `house_floor_area` | f64 on houses | Floor area, m². |
| `house_dwellings` | f64 on houses | Dwellings. |
| `house_type` | category on houses | Type (the typology library's). |
| `house_built` | f64 on houses | Year built. |
| `street_km` | f64 on global | Street length laid out so far, km. |
| `lots_total` | f64 on global | Lots made so far. |
| `houses_total` | f64 on global | Houses built so far. |
| `lots_made` | f64 on global | Lots made this step. |
| `houses_built` | f64 on global | Houses built this step. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `build_lag` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Years from a lot being made to building on it, plus the wait. (yr) |
| `build_wait` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Mean of the exponential wait after the lag. (yr) |
| `house_coverage` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | Share of a lot a house may cover. |
| `house_floors` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Floors a house may have (the envelope). |
| `lot_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 450 | Lot size of the built-in lots generator. (m²) |
| `max_block` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 300000 | Blocks (the precinct less its streets' reserves) larger than this aren't divided (parks, reserves, land beyond). (m²) |
| `max_house_lot` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2000 | Lots larger than this aren't built on (superlots, reserves). (m²) |
| `max_lots` | 500000 | Most lots (and houses) the run may make. |
| `max_streets` | 100000 | Most streets the run may lay out. |
| `min_frontage` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Narrowest frontage (a rule). (m) |
| `min_lot` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | Smallest lot (a rule). (m²) |
| `reserve` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | Street reserve: blocks are shrunk by half of it to their lots. (m) |
| `setbacks` | `4.5, 1, 3` | Front, side and rear setbacks of houses. (m) |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for precincts' release years, as the planner's. Empty: the run's. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `typologies` | `melbourne` | Building types for the built-in buildings generator (when `building_generator` isn't connected; a connected one brings its own): a library shipped with the app (melbourne: Greater Melbourne's seven common types, typologies/melbourne.ron), or `file` for `typologies_file`. One of `melbourne`, `file`. |
| `typologies_file` |  | A typology library file (relative to the graph), when `typologies` is `file`. |
| `zone` |  | Planning zone code the new lots get (GRZ1 in Victoria's growth areas, R1 in many US towns); required. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
