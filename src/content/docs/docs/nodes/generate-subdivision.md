---
title: "Subdivision"
description: "Gives models a generator that divides sites into lots fronting a street (oriented-box splits), with sizes drawn from the reference lots nearest each site."
editUrl: false
---

`generate/subdivision`

Gives models a generator that divides sites into lots fronting a street (oriented-box splits), with sizes drawn from the reference lots nearest each site. Unconnected, every lot is `default_area` (uniform lots).

## How it works

Divides a site (a block inside its street reserves) into lots that front a street, after Vanegas et al.'s oriented-box subdivision: as many lots as the site holds at the mean of the reference lots nearest it (`reference`, within `radius` 1,500 m, at most `neighbours` 300, between `min_reference` 150 and `max_reference` 2,000 m²; optionally only those `within` given land), or at a density target the model gives; each lot's size drawn from them (`spread` 0.15 on the log), scaled to fill the site. A part is cut in two, its lots shared by count, the cut placed where the areas come out right: along its main frontage (two rows back to back) when deeper than 1.7 lots, across it otherwise, the other way if a side then has no frontage (`frontage_tol` 12 m from a street line, at least `min_frontage`), can't hold its lots (`min_area`), or the sizes drawn don't fit (then equal sizes). A side in several pieces (a cul-de-sac's head in the way) shares its lots between them by area, none more than it holds at `min_area`, slivers too small for a lot joining a piece they touch; a part gets no more lots than its frontage holds at `min_frontage`, and one fewer, a little larger, when no cut works. A part where no cut gives every lot a frontage stays whole (a strip along an edge with no street: in effect a reserve). Sizes change by `trend` a year from `reference_year` (the Tarneit backcast: −2.5% a year from 2007.5, from the lots made 2003–2010). Without reference lots: uniform lots of `default_area` (450 m²), the uniform-lot baseline.

## Inputs

| Port | Carries | |
|---|---|---|
| `reference` | layer | Lots to draw sizes from (polygons): a place's lots before the run. |
| `within` | layer | Only reference lots inside these polygons count (the land built up before the run, say). |

## Outputs

| Port | Carries | |
|---|---|---|
| `lots` | generator | Divides sites into lots. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `default_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 450 | Lot size without reference lots. (m²) |
| `default_depth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Lot depth without reference lots. (m) |
| `frontage_tol` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 12 | How near a street line an edge must be to front it (half a reserve and a little). (m) |
| `max_reference` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2000 | Larger reference lots don't count (reserves, schools, farms). (m²) |
| `min_reference` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 150 | Smaller reference lots don't count (common property, slivers). (m²) |
| `neighbours` | 300 | At most this many of the nearest reference lots. |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1500 | How far from a site its reference lots may be. (m) |
| `reference_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2011 | The year the reference lots stand for. |
| `spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Spread of each lot's size around the one drawn (sd of its log). |
| `trend` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Lots' sizes change by this share a year from `reference_year`. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
