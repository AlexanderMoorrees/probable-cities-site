---
title: "Network from lines"
description: "Builds a network from a line layer (e.g."
editUrl: false
---

`network/from_lines`

Builds a network from a line layer (e.g. OSM roads): lines are split into links wherever they share a vertex, and every link end becomes a node. Lines that cross without a shared vertex (bridges, tunnels) stay unconnected. Link lengths are in CRS units, so use a projected CRS.

## Inputs

| Port | Carries | |
|---|---|---|
| `lines` | layer | Line layer. |
| `class` | category on lines | Road class, carried to links (optional). |
| `speed` | f64 on lines | Speed limit, carried to links (optional). |
| `lanes` | f64 on lines | Lane count, carried to links (optional). |
| `oneway` | category on lines | One-way flag, carried to links (optional). |
| `opened` | f64 on lines | Year the line opened (decimal), carried to links for an infrastructure model (optional). |
| `closed` | f64 on lines | Year the line closed, carried to links (optional). |
| `hgv` | category on lines | Whether heavy goods vehicles may use it (OSM hgv), carried to links (optional). |
| `maxweight` | f64 on lines | Weight limit, t (OSM maxweight), carried to links (optional). |
| `maxheight` | f64 on lines | Height limit, m (OSM maxheight), carried to links (optional). |

## Outputs

| Port | Carries | |
|---|---|---|
| `nodes` | network node layer | Intersections and dead ends. |
| `links` | network link layer | Line pieces between nodes. |
| `degree` | u32 on nodes | Links meeting at the node. |
| `from` | u32 on links | Start node (row in `nodes`). |
| `to` | u32 on links | End node (row in `nodes`). |
| `length` | f64 on links | Link length, in CRS units. |
| `source_line` | u32 on links | Row of the original line. |
| `class` | category on links | Road class. |
| `speed` | f64 on links | Speed limit (NaN where unknown). |
| `lanes` | f64 on links | Lane count (NaN where unknown). |
| `oneway` | category on links | One-way flag. |
| `opened` | f64 on links | Year the link opened (NaN: open throughout; 9999 or more: not scheduled). |
| `closed` | f64 on links | Year the link closed (NaN: never). |
| `hgv` | category on links | Heavy goods vehicle access (OSM hgv: yes, no, designated, destination…). |
| `maxweight` | f64 on links | Weight limit, t (NaN where none). |
| `maxheight` | f64 on links | Height limit, m (NaN where none). |
