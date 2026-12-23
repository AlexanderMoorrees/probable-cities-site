---
title: "Rail lines"
description: "A generated city's rail lines: one along each corridor but the freeway's, beside its radial road, from the centre out, with stations every so often and at the activity centres they pass, and the land…"
editUrl: false
---

`city/transit`

A generated city's rail lines: one along each corridor but the freeway's, beside its radial road, from the centre out, with stations every so often and at the activity centres they pass, and the land they run on (as OpenStreetMap maps railway land: `landuse` = railway), which [`city/districts`](../../nodes/city-districts/) and [`city/streets`](../../nodes/city-streets/) keep clear.

## How it works

[`city/terrain`](../../nodes/city-terrain/): fractal hills with a regional fall and a meandering river in its valley, as a grid of heights (50 m cells over `size_km` 16 km; feed [`terrain/slope`](../../nodes/terrain-slope/)) and the river as polygons. [`city/structure`](../../nodes/city-structure/): `corridors` (5) radiating from the centre, gently curving, and activity centres along them every `spacing_km` (2.4), every third a major one. [`city/arterials`](../../nodes/city-arterials/): Melbourne's mile grid of arterial roads (`spacing` 1,600 m, half that within `inner_km` of the centre), wobbling a little, radial roads along the corridors and a freeway beside one, bridged over the river every so often, tagged as OpenStreetMap tags roads (`highway`, `maxspeed` and `lanes` as numbers, `oneway`, `opened`) and noded where they cross (a freeway only at the primary roads). `city/transit`: a rail line beside each corridor's radial road but the freeway's, stations every `station_km` (1.2) and at the centres they pass, and the railway land (`landuse` = railway, 24 m wide), which the districts and streets keep clear. [`city/districts`](../../nodes/city-districts/): the land between the arterials (less water and railway land), each piece given to a district nearest the centre first (or towards its bearing) until the people its profile's density puts there reach the district's (`districts`: `name = profile, people, era[, bearing]; ...`, by default an inner suburb of 11,000 after Maribyrnong laid out about 1915, a middle ring of 21,000 after Whitehorse from the 1960s and a growth area of 18,000 after Whittlesea from 2008); the rest is rural.

## Inputs

| Port | Carries | |
|---|---|---|
| `corridors` | layer | Corridors (lines, from [`city/structure`](../../nodes/city-structure/)). |
| `centres` | layer | Activity centres (points, from [`city/structure`](../../nodes/city-structure/)): stations at those beside a line. |

## Outputs

| Port | Carries | |
|---|---|---|
| `rail` | layer | The rail lines (lines). |
| `railway` | category on rail | rail, as OpenStreetMap tags it. |
| `line` | category on rail | The line's name. |
| `stations` | layer | Stations (points). |
| `station` | category on stations | The station's name. |
| `station_line` | f64 on stations | The line's number (0 for the central station). |
| `railway_land` | zone layer | The land the lines run on (polygons). |
| `landuse` | category on railway\_land | railway, as OpenStreetMap tags it. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `crs` | `EPSG:7855` | The coordinate system the city is laid out in (metres). |
| `freeway` | 1 | The corridor with the freeway, which has no line (0: every corridor has one). |
| `offset` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | From the radial road's middle to the line's. (m) |
| `reserve` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 24 | The railway land's width. (m) |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
| `size_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | The square the lines stay in. (km) |
| `station_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.2 | Between stations. (km) |
| `x` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 330000 | The city centre: easting. (m) |
| `y` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5820000 | The city centre: northing. (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
