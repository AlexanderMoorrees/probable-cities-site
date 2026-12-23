---
title: "New development"
description: "Land developed between two dates, from the street networks before and after: the built-up land after (blocks of the 'after' network no larger than 'max_block', grown by 'gap' to take in their…"
editUrl: false
---

`generate/new_development`

Land developed between two dates, from the street networks before and after: the built-up land after (blocks of the `after` network no larger than `max_block`, grown by `gap` to take in their streets) less that before, cut along the major roads, in pieces of at least `min_area`. Each piece's release is the length-weighted median year its streets opened (an `opened` column from a history file), for backcasting growth areas.

## How it works

For backcasts: the land developed between two dates, from the street networks before and after: the blocks of the later network (faces between `min_block` 0.1 and `max_block` 6 ha, grown by `gap` 20 m to take in their streets) less the land built up before (grown twice as far), only inside `keep` where given (residential mesh blocks, leaving out industrial estates), cut along major roads (`cut`, `cut_width` 15 m either side) and along every road there before (`road_width` 8 m: the land beside an old road is what's new, not its reserve), with parts narrower than twice `open_width` (30 m) left out (new roads' reserves, slivers), in pieces of at least `min_area` (10 ha), each with the length-weighted median year its streets opened (from a history file's `opened`). Also gives the land built up at the start (`built_before`), whose lots can stand as the reference for subdivision.

## Inputs

| Port | Carries | |
|---|---|---|
| `before` | layer | Streets at the start (lines). |
| `after` | layer | Streets at the end (lines). |
| `opened` | f64 on after | Year each street opened (from `opened_since` on a history file). |
| `cut` | layer | Roads to cut along (the major roads at the start). |
| `keep` | layer | Only land inside these polygons counts (residential mesh blocks, say, or a zoning map's residential districts, leaving out industrial estates). |

## Outputs

| Port | Carries | |
|---|---|---|
| `areas` | zone layer | The land developed, in pieces. |
| `built_before` | zone layer | The land built up at the start. |
| `release` | f64 on areas | Length-weighted median year its streets opened (missing: no years). |
| `ha` | f64 on areas | Hectares. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `cut_width` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Half the width of land along `cut` roads left out. (m) |
| `gap` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Blocks grow by this to take in the streets between them. (m) |
| `max_block` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60000 | Larger faces aren't built-up blocks (farmland between arterials). (m²) |
| `min_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100000 | Smaller pieces are left out. (m²) |
| `min_block` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Smaller faces aren't blocks (islands). (m²) |
| `open_width` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Parts narrower than twice this are left out (the reserves of new roads, slivers). (m) |
| `road_width` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Half the width of land along the other roads at the start left out (their reserves: the land beside them is what's new). (m) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
