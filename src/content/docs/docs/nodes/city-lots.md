---
title: "Lots"
description: "Each block of a generated city subdivided by the lot generator, into lots of the sizes the district's profile has for the block's zone (or for all its residential lots); parks and public land stay…"
editUrl: false
---

`city/lots`

Each block of a generated city subdivided by the lot generator, into lots of the sizes the district's profile has for the block's zone (or for all its residential lots); parks and public land stay whole.

## How it works

[`city/streets`](../../nodes/city-streets/): each district's land laid out by the streets generator with its profile's streets as targets (and its orientation order, so a place whose streets run every way gets curving estates), joined to the arterials, every road noded at its junctions. [`city/planning`](../../nodes/city-planning/): the blocks between the streets, each district's zoned to its profile's zone shares by rules (commercial at the activity centres, mixed use and residential growth round them and along corridors and arterials, neighbourhood residential on the quietest streets, industry by the freeway, parks by the river and spread out, public land spread out), with Vicmap codes (GRZ1, NRZ1, RGZ1, MUZ, C1Z, C2Z, IN1Z, IN3Z, PPRZ, PUZ2) and mesh block categories. [`city/overlays`](../../nodes/city-overlays/): heritage overlays (HO1, ...) on clusters of residential and shopping blocks in districts laid out before 1945 (`heritage` 0.3 of them), in `ZONE_CODE` as Vicmap's overlay layer has it. [`city/mesh_blocks`](../../nodes/city-mesh-blocks/): mesh blocks over all the land (the blocks to their streets' middles, the rural land as Primary Production, water, railway land as Transport), with `MB_CAT26` and `area`. `city/lots`: each block subdivided by the subdivision generator into lots of its profile's sizes for its zone, lots too large cut again without new streets. [`city/buildings`](../../nodes/city-buildings/): a building on each lot by the buildings generator, of the types that give the district its profile's mix of houses, townhouses and flats and its dwellings per hectare (flats in growth and mixed-use zones and nearest centres first, walk-ups before apartments when few are wanted, townhouses on the narrowest lots), shops, offices, sheds and schools by zone, built in the district's era or since, with CLUE's and OpenStreetMap's attribute names (`predominant_space_use`, `number_of_floors_above_ground`, `construction_year`, `building:levels`); `districts` keeps some districts' buildings only (the same buildings). [`city/parcels`](../../nodes/city-parcels/): the lots as a parcel layer with the use of the building on each.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Blocks with their zone (from [`city/planning`](../../nodes/city-planning/)). |
| `roads` | layer | Every road (lots front them). |

## Outputs

| Port | Carries | |
|---|---|---|
| `lots` | parcel layer | The lots (polygons). |
| `ZONE_CODE` | category on lots | The zone. |
| `district` | category on lots | The district. |
| `profile` | category on lots | The district's profile. |
| `era` | f64 on lots | The district's era. |
| `block` | f64 on lots | The block it is part of. |
| `area` | f64 on lots | m². |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system (metres). |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
