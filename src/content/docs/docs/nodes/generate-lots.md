---
title: "Generated lots"
description: "A town of rectangular blocks between streets, each divided into lots in two rows, with a building on most lots and zones grouping the blocks."
editUrl: false
---

`generate/lots`

A town of rectangular blocks between streets, each divided into lots in two rows, with a building on most lots and zones grouping the blocks. For models that add and remove lots and buildings, without downloading data. Deterministic for a seed.

## How it works

A town without downloads: `blocks_x` × `blocks_y` rectangular blocks between streets of `street_width`, each `lots_per_block` lots in two rows back to back, widths varying by `variation`; a building on a share `built_share` of lots (covering 30–60% of it, one to three storeys, 10–100 years old, a dwelling per 120 m² of floor); and zones of `zone_blocks` × `zone_blocks` blocks with their streets. The default is a town of 400 lots in six zones. Deterministic for its `seed`.

## Outputs

| Port | Carries | |
|---|---|---|
| `lots` | parcel layer | The lots. |
| `lot_area` | f32 on lots | Each lot's area, m². |
| `buildings` | building layer | The buildings: footprints inside the lots. |
| `storeys` | f32 on buildings | Storeys above ground (1 to 3). |
| `floor_area` | f32 on buildings | Floor area, m²: footprint × storeys. |
| `dwellings` | f32 on buildings | Dwellings: one per 120 m² of floor, at least one. |
| `age` | f32 on buildings | Years since it was built, at the start (10 to 100). |
| `zones` | zone layer | Zones, each a square of blocks with their streets. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `block_depth` | 70 | A block's depth (south to north): two lots deep. (m) |
| `block_width` | 200 | A block's width (west to east). (m) |
| `blocks_x` | 5 | Blocks across (west to east). |
| `blocks_y` | 4 | Blocks up (south to north). |
| `built_share` | 0.9 | Share of lots with a building. |
| `crs` |  | Coordinate system the town is placed in, e.g. EPSG:7855 (MGA zone 55) or EPSG:32632 (UTM 32N) (empty: none stated). |
| `lots_per_block` | 20 | Lots in each block, in two rows back to back. |
| `origin_x` | 0 | West edge of the first block. |
| `origin_y` | 0 | South edge of the first block. |
| `seed` | 1 | Generator seed (independent of the run seed). |
| `street_width` | 20 | The street reserve between blocks. (m) |
| `variation` | 0.3 | How much lot widths vary (0: all equal). |
| `zone_blocks` | 2 | Blocks along each side of a zone. |
