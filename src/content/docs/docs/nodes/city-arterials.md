---
title: "Arterial roads"
description: "A generated city's arterial roads: a grid (Melbourne's arterials are a mile apart, closer near the centre), wobbling a little, turned to a bearing; radial roads along the corridors, and a freeway…"
editUrl: false
---

`city/arterials`

A generated city's arterial roads: a grid (Melbourne's arterials are a mile apart, closer near the centre), wobbling a little, turned to a bearing; radial roads along the corridors, and a freeway along one of them; bridged over water every so often. Tagged as OpenStreetMap tags its roads, so the network node reads them as it reads OpenStreetMap's.

## How it works

[`city/terrain`](../../nodes/city-terrain/): fractal hills with a regional fall and a meandering river in its valley, as a grid of heights (50 m cells over `size_km` 16 km; feed [`terrain/slope`](../../nodes/terrain-slope/)) and the river as polygons. [`city/structure`](../../nodes/city-structure/): `corridors` (5) radiating from the centre, gently curving, and activity centres along them every `spacing_km` (2.4), every third a major one. `city/arterials`: Melbourne's mile grid of arterial roads (`spacing` 1,600 m, half that within `inner_km` of the centre), wobbling a little, radial roads along the corridors and a freeway beside one, bridged over the river every so often, tagged as OpenStreetMap tags roads (`highway`, `maxspeed` and `lanes` as numbers, `oneway`, `opened`) and noded where they cross (a freeway only at the primary roads). [`city/transit`](../../nodes/city-transit/): a rail line beside each corridor's radial road but the freeway's, stations every `station_km` (1.2) and at the centres they pass, and the railway land (`landuse` = railway, 24 m wide), which the districts and streets keep clear. [`city/districts`](../../nodes/city-districts/): the land between the arterials (less water and railway land), each piece given to a district nearest the centre first (or towards its bearing) until the people its profile's density puts there reach the district's (`districts`: `name = profile, people, era[, bearing]; ...`, by default an inner suburb of 11,000 after Maribyrnong laid out about 1915, a middle ring of 21,000 after Whitehorse from the 1960s and a growth area of 18,000 after Whittlesea from 2008); the rest is rural.

## Inputs

| Port | Carries | |
|---|---|---|
| `corridors` | layer | Corridors (lines): radial roads along them. |
| `water` | layer | Water (polygons) to bridge. |

## Outputs

| Port | Carries | |
|---|---|---|
| `roads` | network link layer | The arterial roads (lines). |
| `highway` | category on roads | OpenStreetMap's road class: motorway, primary, secondary or tertiary. |
| `maxspeed` | f64 on roads | Speed limit, km/h (a number, as the OpenStreetMap import gives it). |
| `lanes` | f64 on roads | Lanes (both ways; a number, as the OpenStreetMap import gives it). |
| `oneway` | category on roads | no. |
| `opened` | f64 on roads | Year opened (NaN: before the run). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `bearing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The grid's turn from north. (°) |
| `bridge_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Arterials cross water about this far apart (0: everywhere). (km) |
| `crs` | `EPSG:7855` | The coordinate system the city is laid out in (metres). |
| `freeway` | 1 | The corridor a freeway runs along (0: none). |
| `inner_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3.2 | Within this of the centre (a square), arterials are half as far apart. (km) |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |
| `size_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | The square the grid covers. (km) |
| `spacing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1600 | Between arterials. (m) |
| `wobble` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | How far arterials wander from straight lines. (m) |
| `x` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 330000 | The city centre: easting. (m) |
| `y` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5820000 | The city centre: northing. (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
