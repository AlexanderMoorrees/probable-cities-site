---
title: "Mesh blocks"
description: "Mesh blocks covering a generated city's land, as the ABS's 2026 mesh blocks do: each block between streets (to the streets' middles) with the category its zone gives it, the land left rural as…"
editUrl: false
---

`city/mesh_blocks`

Mesh blocks covering a generated city's land, as the ABS's 2026 mesh blocks do: each block between streets (to the streets' middles) with the category its zone gives it, the land left rural as Primary Production, water as Water and railway land as Transport.

## How it works

[`city/streets`](../../nodes/city-streets/): each district's land laid out by the streets generator with its profile's streets as targets (and its orientation order, so a place whose streets run every way gets curving estates), joined to the arterials, every road noded at its junctions. [`city/planning`](../../nodes/city-planning/): the blocks between the streets, each district's zoned to its profile's zone shares by rules (commercial at the activity centres, mixed use and residential growth round them and along corridors and arterials, neighbourhood residential on the quietest streets, industry by the freeway, parks by the river and spread out, public land spread out), with Vicmap codes (GRZ1, NRZ1, RGZ1, MUZ, C1Z, C2Z, IN1Z, IN3Z, PPRZ, PUZ2) and mesh block categories. [`city/overlays`](../../nodes/city-overlays/): heritage overlays (HO1, ...) on clusters of residential and shopping blocks in districts laid out before 1945 (`heritage` 0.3 of them), in `ZONE_CODE` as Vicmap's overlay layer has it. `city/mesh_blocks`: mesh blocks over all the land (the blocks to their streets' middles, the rural land as Primary Production, water, railway land as Transport), with `MB_CAT26` and `area`. [`city/lots`](../../nodes/city-lots/): each block subdivided by the subdivision generator into lots of its profile's sizes for its zone, lots too large cut again without new streets. [`city/buildings`](../../nodes/city-buildings/): a building on each lot by the buildings generator, of the types that give the district its profile's mix of houses, townhouses and flats and its dwellings per hectare (flats in growth and mixed-use zones and nearest centres first, walk-ups before apartments when few are wanted, townhouses on the narrowest lots), shops, offices, sheds and schools by zone, built in the district's era or since, with CLUE's and OpenStreetMap's attribute names (`predominant_space_use`, `number_of_floors_above_ground`, `construction_year`, `building:levels`); `districts` keeps some districts' buildings only (the same buildings). [`city/parcels`](../../nodes/city-parcels/): the lots as a parcel layer with the use of the building on each.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Blocks with their category (from [`city/planning`](../../nodes/city-planning/)). |
| `areas` | layer | The land between the arterials (from [`city/districts`](../../nodes/city-districts/)): what no district has is rural. |
| `water` | layer | Water (polygons). |
| `rail` | layer | Railway land (polygons). |

## Outputs

| Port | Carries | |
|---|---|---|
| `mesh_blocks` | zone layer | The mesh blocks (polygons). |
| `MB_CODE26` | category on mesh\_blocks | The mesh block's code. |
| `MB_CAT26` | category on mesh\_blocks | Its category (Residential, Commercial, Industrial, Parkland, Education, Primary Production, Water, Transport). |
| `AREASQKM26` | f64 on mesh\_blocks | Its area, km². |
| `area` | f64 on mesh\_blocks | Its area, m² (as imports give every polygon's). |
| `district` | category on mesh\_blocks | Its district (empty for rural land, water and railway land). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `half_street` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Half a local street's reserve, added round each block (mesh blocks run to the streets' middles). (m) |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
