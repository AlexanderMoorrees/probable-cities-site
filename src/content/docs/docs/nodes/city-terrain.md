---
title: "Synthetic terrain"
description: "Relief for a generated city: fractal hills, a regional fall towards one side and a meandering river in its valley, as a grid of heights (feed it to 'terrain/slope') with the river's cells marked, and…"
editUrl: false
---

`city/terrain`

Relief for a generated city: fractal hills, a regional fall towards one side and a meandering river in its valley, as a grid of heights (feed it to [`terrain/slope`](../../nodes/terrain-slope/)) with the river's cells marked, and the river as polygons.

## How it works

`city/terrain`: fractal hills with a regional fall and a meandering river in its valley, as a grid of heights (50 m cells over `size_km` 16 km; feed [`terrain/slope`](../../nodes/terrain-slope/)) and the river as polygons. [`city/structure`](../../nodes/city-structure/): `corridors` (5) radiating from the centre, gently curving, and activity centres along them every `spacing_km` (2.4), every third a major one. [`city/arterials`](../../nodes/city-arterials/): Melbourne's mile grid of arterial roads (`spacing` 1,600 m, half that within `inner_km` of the centre), wobbling a little, radial roads along the corridors and a freeway beside one, bridged over the river every so often, tagged as OpenStreetMap tags roads (`highway`, `maxspeed` and `lanes` as numbers, `oneway`, `opened`) and noded where they cross (a freeway only at the primary roads). [`city/transit`](../../nodes/city-transit/): a rail line beside each corridor's radial road but the freeway's, stations every `station_km` (1.2) and at the centres they pass, and the railway land (`landuse` = railway, 24 m wide), which the districts and streets keep clear. [`city/districts`](../../nodes/city-districts/): the land between the arterials (less water and railway land), each piece given to a district nearest the centre first (or towards its bearing) until the people its profile's density puts there reach the district's (`districts`: `name = profile, people, era[, bearing]; ...`, by default an inner suburb of 11,000 after Maribyrnong laid out about 1915, a middle ring of 21,000 after Whitehorse from the 1960s and a growth area of 18,000 after Whittlesea from 2008); the rest is rural.

## Outputs

| Port | Carries | |
|---|---|---|
| `grid` | grid layer | The terrain's cells. |
| `height` | f64 on grid | Height above the plain, m. |
| `water` | u8 on grid | 1 in the river. |
| `water_areas` | layer | The river, as polygons. |
| `kind` | category on water\_areas | What the water is (river). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `cell` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50 | A cell's side. (m) |
| `crs` | `EPSG:7855` | The coordinate system the city is laid out in (metres). |
| `fall` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | How much the land falls across the square, towards `fall_bearing`. (m) |
| `fall_bearing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | Where the land falls towards (compass bearing). (°) |
| `hill_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3000 | How wide the largest hills are. (m) |
| `meander` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 500 | How far the river winds from a straight line. (m) |
| `relief` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | How high the hills rise above the plain. (m) |
| `river` | on | Lay a river through the square. |
| `river_bearing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | Which way the river flows (compass bearing). (°) |
| `river_offset` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 800 | How far the river passes to the side of the centre. (m) |
| `river_width` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | The river's width. (m) |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
| `size_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | The square the terrain covers. (km) |
| `valley` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 12 | How deep the river's valley is cut. (m) |
| `x` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 330000 | The city centre: easting. (m) |
| `y` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5820000 | The city centre: northing. (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
