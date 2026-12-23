---
title: "Import File Geodatabase"
description: "Reads a vector file as a layer."
editUrl: false
---

`import/filegdb`

Reads a vector file as a layer. Every attribute in the file becomes an output port; text attributes become categories.

## Outputs

| Port | Carries | |
|---|---|---|
| `layer` | parcel layer | The imported features. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `bbox` |  | Keep only features overlapping a box: 'xmin, ymin, xmax, ymax' in the layer's coordinates (after reprojection), e.g. to cut a state's roads down to a city. Empty keeps all. |
| `path` |  | File to read. Relative paths are relative to the graph file. |
| `role` | `parcel` | What the file's features represent. One of `parcel`, `building`, `zone`, `region`, `household`, `person`, `firm`, `trip`, `project`, `facility`, `network_node`, `network_link`. |
| `sample` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | The share of all the things the file's features are a sample of: 1 when it holds them all; below 1, each feature stands for 1 ÷ sample of them, and sums and counts over the layer are scaled up. |
| `table` |  | Feature class to read (e.g. PARCEL\_VIEW). Empty reads the first one. The path is the .gdb folder. |
| `target_crs` |  | Coordinate system to reproject into, e.g. EPSG:28356. Empty keeps the file's. Use a projected (metre) system so areas and distances are meaningful. |
| `where` |  | Keep only some features: `attribute = a, b` or `attribute != a, b` (a trailing \* matches any ending), or a number compared (`area >= 25`, also >, \<=, \<); several separated by ';' must all hold. Empty keeps all. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
