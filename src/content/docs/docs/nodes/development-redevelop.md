---
title: "Redevelopment (lots and buildings)"
description: "Redevelops lots one at a time."
editUrl: false
---

`development/redevelop`

Redevelops lots one at a time. Each year a lot's chance is the rate times its pressure. Its buildings are demolished; a lot smaller than the consolidation size is first merged with neighbouring lots redeveloped the same year (when they make one piece), and a lot larger than the subdivision size is split in two across its length (or divided by the lots generator, when one is wired); then each lot gets a new building covering part of it, a storey or two taller than what stood there, up to its height limit. Lots and buildings are added and removed as it goes, so record them onto zones (a map's `onto`).

## How it works

The first model that adds and removes rows. Its lots and buildings slots are growable: their row counts change during the run. Each year a lot is redeveloped with chance `rate` × its `pressure` (connect demand, prices or a policy; 1 unconnected). The buildings on it (those whose centroid it contains) are demolished. A lot larger than `subdivide_area` is first split in two through its centroid, across its longest direction, and each part shares the lot's amounts by area; with a lots generator wired (`lot_generator`), it is divided by the generator instead, into lots no smaller than `min_lot` (200 m²), when what comes back is valid and fills the lot. Lots smaller than `consolidate_area` (0, off) are first merged with neighbouring lots redeveloped the same year (sharing an edge, in row order) until the site is that large (consolidation: the merger takes the amounts of the lots merged, and its lineage names them); a merged site gets one building. Then each lot gets a new building covering `coverage` of it, a storey or two taller than the tallest it replaces, up to the lot's `max_storeys`, with a dwelling per `dwelling_size` of floor. The first new building on a lot is recorded as replacing the first one demolished, so a building's lineage is its site's history. Outputs: buildings' storeys, floor area, dwellings and the year built; lots' `redeveloped` flag (1 once redeveloped) and the year last redeveloped. The starting buildings' storeys, floor area and dwellings come from its `start_` inputs.

Lots and buildings change rows, so models reading them directly must follow rows; read their fields through zones instead (a connection converts them), and record their maps onto zones (`onto`, with `how`: count, sum, mean, min or max). The transforms (recode, convert, combine, weighted mean) work row by row and follow rows, so a lot's pressure or a building's storeys can come from its attributes. Each lot draws from its own random stream (by id), so paired simulations redevelop the same lots.

`examples/redevelopment.ron` runs it on a generated town under a three-storey limit and upzoned to six. Each parcel's pressure comes from its predominant use (vacant land and parking three and two times a house's, apartments a quarter, parks and public land never), and the buildings' storeys from OpenStreetMap's `building:levels`, read as numbers by a recode (two where missing). With a rate of 1–3% a year and an eight-storey limit, 20 years split 500 to 1,000 parcels and replace 4,000 to 9,000 buildings: a redeveloped lot loses all its buildings (houses, sheds, garages) for one. It shows the platform on real geometry; the pressures and rate are invented.

## Inputs

| Port | Carries | |
|---|---|---|
| `lots` | parcel layer | The lots. |
| `buildings` | building layer | The buildings on them (a building is on the lot containing its centroid). |
| `pressure` | f32 on lots | Multiplies each lot's chance of redevelopment (demand, prices, a policy). |
| `max_storeys` | f32 on lots | Each lot's height limit, in storeys (zoning). |
| `start_storeys` | f32 on buildings | Storeys of the buildings at the start. |
| `start_floor_area` | f32 on buildings | Floor area of the buildings at the start, m² (0: footprint × storeys). |
| `start_dwellings` | f32 on buildings | Dwellings in the buildings at the start. |
| `lot_generator` | generator | Divides large lots when they're redeveloped (unwired, a large lot is split in two). |

## Outputs

| Port | Carries | |
|---|---|---|
| `storeys` | f32 on buildings | Storeys. |
| `floor_area` | f32 on buildings | Floor area, m². |
| `dwellings` | f32 on buildings | Dwellings. |
| `built` | f32 on buildings | Years into the run it was built (0: standing at the start). |
| `redeveloped` | f32 on lots | 1 once the lot has been redeveloped, 0 before (a map of its maximum onto zones gives each zone's chance of any). |
| `last_redeveloped` | f32 on lots | Years into the run it was last redeveloped (0: not yet). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `consolidate_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Lots smaller than this, redeveloped the same year as their neighbours, are merged with them first, until the site is this large (0: never). (m²) |
| `coverage` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of a lot a new building covers. |
| `dwelling_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 90 | Floor area per new dwelling. (m²) |
| `max_storeys` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Height limit where `max_storeys` isn't connected. |
| `min_lot` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | The smallest lot the lots generator may make. (m²) |
| `rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Chance a lot is redeveloped in a year, at pressure 1. (1/yr) |
| `subdivide_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 900 | Lots larger than this are split in two when redeveloped (or divided by `lot_generator`). (m²) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
