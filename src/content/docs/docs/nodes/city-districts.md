---
title: "Districts"
description: "The land between a generated city's arterials, each piece given to a district, nearest the centre first (or towards a district's bearing), until the people its profile's density puts there reach the…"
editUrl: false
---

`city/districts`

The land between a generated city's arterials, each piece given to a district, nearest the centre first (or towards a district's bearing), until the people its profile's density puts there reach the district's: so an inner suburb rings the centre, a middle ring follows, and a growth area reaches out one way. Land left over is rural.

## How it works

[`city/terrain`](../../nodes/city-terrain/): fractal hills with a regional fall and a meandering river in its valley, as a grid of heights (50 m cells over `size_km` 16 km; feed [`terrain/slope`](../../nodes/terrain-slope/)) and the river as polygons. [`city/structure`](../../nodes/city-structure/): `corridors` (5) radiating from the centre, gently curving, and activity centres along them every `spacing_km` (2.4), every third a major one. [`city/arterials`](../../nodes/city-arterials/): Melbourne's mile grid of arterial roads (`spacing` 1,600 m, half that within `inner_km` of the centre), wobbling a little, radial roads along the corridors and a freeway beside one, bridged over the river every so often, tagged as OpenStreetMap tags roads (`highway`, `maxspeed` and `lanes` as numbers, `oneway`, `opened`) and noded where they cross (a freeway only at the primary roads). [`city/transit`](../../nodes/city-transit/): a rail line beside each corridor's radial road but the freeway's, stations every `station_km` (1.2) and at the centres they pass, and the railway land (`landuse` = railway, 24 m wide), which the districts and streets keep clear. `city/districts`: the land between the arterials (less water and railway land), each piece given to a district nearest the centre first (or towards its bearing) until the people its profile's density puts there reach the district's (`districts`: `name = profile, people, era[, bearing]; ...`, by default an inner suburb of 11,000 after Maribyrnong laid out about 1915, a middle ring of 21,000 after Whitehorse from the 1960s and a growth area of 18,000 after Whittlesea from 2008); the rest is rural.

## Inputs

| Port | Carries | |
|---|---|---|
| `roads` | layer | The arterial roads (lines). |
| `water` | layer | Water (polygons), kept clear. |
| `rail` | layer | Railway land (polygons, from [`city/transit`](../../nodes/city-transit/)), kept clear. |

## Outputs

| Port | Carries | |
|---|---|---|
| `areas` | layer | The land between arterials (polygons). |
| `district` | category on areas | The district (empty: rural). |
| `profile` | category on areas | The profile the district follows. |
| `era` | f64 on areas | The year the district's streets were mostly laid out. |
| `people` | f64 on areas | People its profile's density puts on the area's land. |
| `distance` | f64 on areas | From the centre, m. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system the city is laid out in (metres). |
| `districts` | see the app | Districts: `name = profile, people, era[, bearing]`, semicolon-separated, inner first. |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `reserve` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | An arterial road's reserve (kept clear of the land either side). (m) |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
| `size_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | The square the city may fill. (km) |
| `x` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 330000 | The city centre: easting. (m) |
| `y` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5820000 | The city centre: northing. (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
