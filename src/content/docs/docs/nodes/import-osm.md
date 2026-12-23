---
title: "Import OpenStreetMap"
description: "Reads a vector file as a layer."
editUrl: false
---

`import/osm`

Reads a vector file as a layer. Every attribute in the file becomes an output port; text attributes become categories.

## How it works

Schools, child care, hospitals, clinics, doctors, pharmacies, aged care, libraries, community centres, emergency services and supermarkets as points with their `kind`, `capacity` and `beds`. The import's `history` parameter holds the tolerances history files are read with.

## Outputs

| Port | Carries | |
|---|---|---|
| `layer` | parcel layer | The imported features. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `as_of` |  | Read an OpenStreetMap history file (.osh.pbf) as it stood at the start of a date: YYYY, YYYY-MM or YYYY-MM-DD, e.g. a backcast's start year. Empty: the latest state. |
| `bbox` |  | Keep only features overlapping a box: 'xmin, ymin, xmax, ymax' in the layer's coordinates (after reprojection), e.g. to cut a state's roads down to a city. Empty keeps all. |
| `extract` | `buildings` | What to read: building footprints, land-use areas, all roads, major roads (motorway to tertiary, for traffic), railway lines (rail, tram and metro), as lines, or amenities (schools, child care, hospitals, clinics, doctors, libraries, community centres, emergency services, supermarkets), as points with their kind and capacity, for the facility role. One of `buildings`, `landuse`, `roads`, `major_roads`, `railways`, `amenities`. |
| `history` | `60, 0.5, 500, 2013-01-01, 2` | How a history file is read (dates and opening years): 'metres, share, gap, complete from, construction years'. A road then within the metres (100 at most) of today's line along the share of a segment is the same road; stretches up to the gap (m) that would otherwise split the network are kept; a road first seen before 'complete from' (when the 2012 licence change's redrawing was over) counts as opened then only if under construction there first; a road under construction without an opening date opens the construction years after the file's date. Set on one city's major roads, 2011–2021: another may be mapped differently. |
| `implicit_speeds` | on | Roads whose speed limit is a country's general one (maxspeed=AU:urban, GB:nsl\_single, DE:zone30) get it in km/h from a table of countries' limits; otherwise those roads have no `maxspeed`, and networks use their class's default speed. |
| `opened_since` |  | Roads and railways get the year they opened (the `opened` column, for an infrastructure model), from a history file: those that opened after this date (YYYY, YYYY-MM or YYYY-MM-DD, e.g. a backcast's start) get the year, checked yearly; the rest are open throughout. Empty: no dates. |
| `path` |  | File to read. Relative paths are relative to the graph file. |
| `planned` | off | Roads and railways also include those under construction or proposed (latest state only), as the class they're planned as, with `opened` from their opening date; without one, two years after the file's date if under construction, or 9999 if proposed (not scheduled: built only if an investment model chooses them). |
| `role` | `parcel` | What the file's features represent. One of `parcel`, `building`, `zone`, `region`, `household`, `person`, `firm`, `trip`, `project`, `facility`, `network_node`, `network_link`. |
| `sample` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | The share of all the things the file's features are a sample of: 1 when it holds them all; below 1, each feature stands for 1 ÷ sample of them, and sums and counts over the layer are scaled up. |
| `target_crs` |  | Coordinate system to reproject into, e.g. EPSG:28356. Empty keeps the file's. Use a projected (metre) system so areas and distances are meaningful. |
| `where` |  | Keep only some features: `attribute = a, b` or `attribute != a, b` (a trailing \* matches any ending), or a number compared (`area >= 25`, also >, \<=, \<); several separated by ';' must all hold. Empty keeps all. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
