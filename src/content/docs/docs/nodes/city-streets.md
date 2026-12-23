---
title: "Local streets"
description: "Local streets in each district's land: the street generator (a modified grid turned to the arterials, with the blocks, stagger, cul-de-sacs and bends that best match), its targets the district…"
editUrl: false
---

`city/streets`

Local streets in each district's land: the street generator (a modified grid turned to the arterials, with the blocks, stagger, cul-de-sacs and bends that best match), its targets the district profile's streets (bearings, blocks and their proportions, junctions, dead ends, how winding streets are). Gives every road, arterials and local streets, tagged as OpenStreetMap tags them.

## How it works

`city/streets`: each district's land laid out by the streets generator with its profile's streets as targets (and its orientation order, so a place whose streets run every way gets curving estates), joined to the arterials, every road noded at its junctions. [`city/planning`](../../nodes/city-planning/): the blocks between the streets, each district's zoned to its profile's zone shares by rules (commercial at the activity centres, mixed use and residential growth round them and along corridors and arterials, neighbourhood residential on the quietest streets, industry by the freeway, parks by the river and spread out, public land spread out), with Vicmap codes (GRZ1, NRZ1, RGZ1, MUZ, C1Z, C2Z, IN1Z, IN3Z, PPRZ, PUZ2) and mesh block categories. [`city/overlays`](../../nodes/city-overlays/): heritage overlays (HO1, ...) on clusters of residential and shopping blocks in districts laid out before 1945 (`heritage` 0.3 of them), in `ZONE_CODE` as Vicmap's overlay layer has it. [`city/mesh_blocks`](../../nodes/city-mesh-blocks/): mesh blocks over all the land (the blocks to their streets' middles, the rural land as Primary Production, water, railway land as Transport), with `MB_CAT26` and `area`. [`city/lots`](../../nodes/city-lots/): each block subdivided by the subdivision generator into lots of its profile's sizes for its zone, lots too large cut again without new streets. [`city/buildings`](../../nodes/city-buildings/): a building on each lot by the buildings generator, of the types that give the district its profile's mix of houses, townhouses and flats and its dwellings per hectare (flats in growth and mixed-use zones and nearest centres first, walk-ups before apartments when few are wanted, townhouses on the narrowest lots), shops, offices, sheds and schools by zone, built in the district's era or since, with CLUE's and OpenStreetMap's attribute names (`predominant_space_use`, `number_of_floors_above_ground`, `construction_year`, `building:levels`); `districts` keeps some districts' buildings only (the same buildings). [`city/parcels`](../../nodes/city-parcels/): the lots as a parcel layer with the use of the building on each.

## Inputs

| Port | Carries | |
|---|---|---|
| `areas` | layer | The districts' land (from [`city/districts`](../../nodes/city-districts/)). |
| `roads` | layer | The arterial roads (from [`city/arterials`](../../nodes/city-arterials/)). |
| `terrain` | grid layer | A grid with slope, for steep land. |
| `slope` | f64 on terrain | Slope, percent. |
| `water` | layer | Water (polygons) streets keep out of. |
| `rail` | layer | Railway land (polygons, from [`city/transit`](../../nodes/city-transit/)) streets keep out of. |

## Outputs

| Port | Carries | |
|---|---|---|
| `roads_out` | network link layer | Every road: arterials and local streets (lines). |
| `highway` | category on roads\_out | OpenStreetMap's road class. |
| `maxspeed` | f64 on roads\_out | Speed limit, km/h (a number, as the OpenStreetMap import gives it). |
| `lanes` | f64 on roads\_out | Lanes (both ways; a number). |
| `oneway` | category on roads\_out | no. |
| `opened` | f64 on roads\_out | Year opened (NaN: before the run). |
| `district` | category on roads\_out | The district a local street is in (empty for arterials). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `max_slope` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | No streets on steeper land. (%) |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `reserve` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | A local street's reserve. (m) |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
