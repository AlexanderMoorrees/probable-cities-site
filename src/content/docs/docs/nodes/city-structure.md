---
title: "Centres and corridors"
description: "A generated city's structure: its centre, the corridors radiating from it (where rail lines and radial roads run, as Melbourne's do), and activity centres along them, every few kilometres, the larger…"
editUrl: false
---

`city/structure`

A generated city's structure: its centre, the corridors radiating from it (where rail lines and radial roads run, as Melbourne's do), and activity centres along them, every few kilometres, the larger ones every third.

## How it works

[`city/terrain`](../../nodes/city-terrain/): fractal hills with a regional fall and a meandering river in its valley, as a grid of heights (50 m cells over `size_km` 16 km; feed [`terrain/slope`](../../nodes/terrain-slope/)) and the river as polygons. `city/structure`: `corridors` (5) radiating from the centre, gently curving, and activity centres along them every `spacing_km` (2.4), every third a major one. [`city/arterials`](../../nodes/city-arterials/): Melbourne's mile grid of arterial roads (`spacing` 1,600 m, half that within `inner_km` of the centre), wobbling a little, radial roads along the corridors and a freeway beside one, bridged over the river every so often, tagged as OpenStreetMap tags roads (`highway`, `maxspeed` and `lanes` as numbers, `oneway`, `opened`) and noded where they cross (a freeway only at the primary roads). [`city/transit`](../../nodes/city-transit/): a rail line beside each corridor's radial road but the freeway's, stations every `station_km` (1.2) and at the centres they pass, and the railway land (`landuse` = railway, 24 m wide), which the districts and streets keep clear. [`city/districts`](../../nodes/city-districts/): the land between the arterials (less water and railway land), each piece given to a district nearest the centre first (or towards its bearing) until the people its profile's density puts there reach the district's (`districts`: `name = profile, people, era[, bearing]; ...`, by default an inner suburb of 11,000 after Maribyrnong laid out about 1915, a middle ring of 21,000 after Whitehorse from the 1960s and a growth area of 18,000 after Whittlesea from 2008); the rest is rural.

## Inputs

| Port | Carries | |
|---|---|---|
| `water` | layer | Water (polygons): no centres in it. |

## Outputs

| Port | Carries | |
|---|---|---|
| `centres` | layer | The centre and the activity centres (points). |
| `kind` | category on centres | cbd, major or local. |
| `rank` | f64 on centres | 1 the centre, 2 major, 3 local. |
| `corridor` | f64 on centres | The corridor a centre is on (0 for the centre). |
| `corridors` | layer | The corridors (lines from the centre outward). |
| `number` | f64 on corridors | The corridor's number, from 1. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `bearing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 25 | The first corridor's bearing (the rest are spread round). (°) |
| `corridors` | 5 | How many corridors. |
| `crs` | `EPSG:7855` | The coordinate system the city is laid out in (metres). |
| `major_every` | 3 | Every this many centres along a corridor is a major one. |
| `radius_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9 | How far the corridors reach. (km) |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
| `spacing_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2.4 | Between activity centres along a corridor. (km) |
| `x` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 330000 | The city centre: easting. (m) |
| `y` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5820000 | The city centre: northing. (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
