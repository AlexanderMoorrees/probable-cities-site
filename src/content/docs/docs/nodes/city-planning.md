---
title: "Planning zones by rules"
description: "Zones and overlays for a generated city, by rules rather than from a planning scheme: the blocks between its streets, each district's zoned to the shares of its profile's zones (Victoria Planning…"
editUrl: false
---

`city/planning`

Zones and overlays for a generated city, by rules rather than from a planning scheme: the blocks between its streets, each district's zoned to the shares of its profile's zones (Victoria Planning Provisions codes): commercial zones at activity centres, mixed use and residential growth round them and along corridors and arterials, neighbourhood residential on the quietest streets, industry clustered by the freeway or rail, parks by the river and spread out, public land (schools) spread out, general residential the rest. [`city/overlays`](../../nodes/city-overlays/) adds heritage overlays.

## How it works

[`city/streets`](../../nodes/city-streets/): each district's land laid out by the streets generator with its profile's streets as targets (and its orientation order, so a place whose streets run every way gets curving estates), joined to the arterials, every road noded at its junctions. `city/planning`: the blocks between the streets, each district's zoned to its profile's zone shares by rules (commercial at the activity centres, mixed use and residential growth round them and along corridors and arterials, neighbourhood residential on the quietest streets, industry by the freeway, parks by the river and spread out, public land spread out), with Vicmap codes (GRZ1, NRZ1, RGZ1, MUZ, C1Z, C2Z, IN1Z, IN3Z, PPRZ, PUZ2) and mesh block categories. [`city/overlays`](../../nodes/city-overlays/): heritage overlays (HO1, ...) on clusters of residential and shopping blocks in districts laid out before 1945 (`heritage` 0.3 of them), in `ZONE_CODE` as Vicmap's overlay layer has it. [`city/mesh_blocks`](../../nodes/city-mesh-blocks/): mesh blocks over all the land (the blocks to their streets' middles, the rural land as Primary Production, water, railway land as Transport), with `MB_CAT26` and `area`. [`city/lots`](../../nodes/city-lots/): each block subdivided by the subdivision generator into lots of its profile's sizes for its zone, lots too large cut again without new streets. [`city/buildings`](../../nodes/city-buildings/): a building on each lot by the buildings generator, of the types that give the district its profile's mix of houses, townhouses and flats and its dwellings per hectare (flats in growth and mixed-use zones and nearest centres first, walk-ups before apartments when few are wanted, townhouses on the narrowest lots), shops, offices, sheds and schools by zone, built in the district's era or since, with CLUE's and OpenStreetMap's attribute names (`predominant_space_use`, `number_of_floors_above_ground`, `construction_year`, `building:levels`); `districts` keeps some districts' buildings only (the same buildings). [`city/parcels`](../../nodes/city-parcels/): the lots as a parcel layer with the use of the building on each.

## Inputs

| Port | Carries | |
|---|---|---|
| `areas` | layer | The districts' land (from [`city/districts`](../../nodes/city-districts/)). |
| `roads` | layer | Every road (from [`city/streets`](../../nodes/city-streets/)). |
| `centres` | layer | Activity centres (points) with their rank. |
| `corridors` | layer | Corridors (lines). |
| `water` | layer | Water (polygons). |

## Outputs

| Port | Carries | |
|---|---|---|
| `zones` | zone layer | Blocks with their zone (polygons). |
| `ZONE_CODE` | category on zones | The zone, as Vicmap Planning codes it (GRZ1, NRZ1, C1Z, IN1Z, PPRZ, ...). |
| `district` | category on zones | The district. |
| `profile` | category on zones | The district's profile. |
| `era` | f64 on zones | The district's era. |
| `LGA` | category on zones | The district (as Vicmap Planning names a block's council). |
| `centre_distance` | f64 on zones | To the nearest activity centre, m. |
| `MB_CODE26` | category on zones | A mesh block code for the block (each block is a mesh block). |
| `MB_CAT26` | category on zones | The block's mesh block category, from its zone (Residential, Commercial, Industrial, Parkland, Education). |
| `AREASQKM26` | f64 on zones | The block's area, km² (with half its streets). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `reserve` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | A local street's reserve (kept off the blocks). (m) |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
