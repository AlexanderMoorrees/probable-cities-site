---
title: "Land cover"
description: "Land cover in a generated city: each mesh block's cover as shares of ESA WorldCover's eleven classes, drawn around its land use's composition, with its dominant class and tree canopy."
editUrl: false
---

`city/land_cover`

Land cover in a generated city: each mesh block's cover as shares of ESA WorldCover's eleven classes, drawn around its land use's composition, with its dominant class and tree canopy.

## How it works

Facilities placed by the profiles' densities (learned from OpenStreetMap's amenities by [`profile/learn`](../../nodes/profile-learn/)) or the node's, on blocks whose zones suit them; each mesh block's WorldCover shares around its land use's composition. City nodes' `schema` is `melbourne`, `neutral` or a schema file.

## Inputs

| Port | Carries | |
|---|---|---|
| `mesh_blocks` | layer | Mesh blocks with their land use (from [`city/mesh_blocks`](../../nodes/city-mesh-blocks/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `land_cover` | zone layer | The mesh blocks with their land cover (polygons). |
| `cover` | \[f64; 11\] on land\_cover | Shares of WorldCover's classes, in its order (tree cover, shrubland, grassland, cropland, built-up, bare, snow and ice, water, wetland, mangroves, moss and lichen). |
| `dominant` | category on land\_cover | The class covering most of the block. |
| `canopy` | f64 on land\_cover | The share under trees. |
| `land_use` | category on land\_cover | The block's land use. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `compositions` | see the app | What each land use is covered by on average: `use = class share, class share; …` (classes: tree\_cover, shrubland, grassland, cropland, built\_up, bare, snow\_ice, water, wetland, mangroves, moss\_lichen). A land use not listed is built-up. |
| `concentration` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | How closely blocks follow their land use's composition (a Dirichlet's precision; 0: exactly). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
