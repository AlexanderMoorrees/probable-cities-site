---
title: "Streets generator"
description: "Gives models a generator that lays out local streets in an area: a modified grid turned to the roads at its edge, with the blocks, stagger, cul-de-sacs and bends that best match the reference streets…"
editUrl: false
---

`generate/streets`

Gives models a generator that lays out local streets in an area: a modified grid turned to the roads at its edge, with the blocks, stagger, cul-de-sacs and bends that best match the reference streets around it, joined to existing roads at spaced access points, off steep land. Unconnected, a plain grid of `block_long` × `block_short` blocks.

## How it works

Lays out local streets for an area (a precinct) as a modified grid: streets along the blocks' long sides, cross streets between them shifted row to row (T-junctions), some cut short as cul-de-sacs (55% of the way, a court from one side), bent by a gentle wave for winding streets, turned to the roads along the area's edge (or its own longest direction). From its reference streets (`reference`: a place's local streets before the run) it reads, within `radius` (1,500 m) of each area with at least `min_blocks` (20) blocks: the blocks' median area and proportions (faces of the network between `min_block` 0.2 ha and `max_block` 5 ha), the dead-end share, junctions per km² of built-up land, the length by bearing and how winding the streets are (length over the distance between ends). Layouts are measured with the scorecard's measures and the closest kept, searched one choice at a time (two rounds of coordinate descent over: the turn, to the edge's roads, the streets around's main bearing or the area's longest direction; blocks either way; no bend, half or the full bend the winding suggests, at most 8% of its wavelength; cul-de-sacs at one, a half and one and a half times the share the dead ends suggest; staggers of 0.35 and 0.85; a street inside every edge, a ring, or only inside edges facing a road), every layout with the same draws so they differ only by the choices; they are measured over the area and 10 m beyond it, to take in where its streets join the roads. Lines are clipped to the area less land to avoid and land steeper than `max_slope` (15%, on a `terrain` grid's `slope`). Along edges facing a road, streets stop at a street `edge_offset` (40 m) inside (lots back onto the road), which joins the road at access points no closer than `access_spacing` (250 m); streets that reach an edge with no road stay as stubs, and the next area's streets join them. Areas larger than `connector_area` (40 ha) get a connector through the middle, joined to roads at both ends and routed by A* over the slope (each step's length × (1 + `slope_weight` 0.1 × slope %)). With no reference, or `plain`, it lays a plain grid of `block_long` × `block_short` (200 × 80 m) blocks: the grid baseline.

## Inputs

| Port | Carries | |
|---|---|---|
| `reference` | layer | Streets to match (lines): a place's local streets before the run. |
| `terrain` | grid layer | A grid with slope, for steep land and climbing costs. |
| `slope` | f64 on terrain | Slope, percent (from [`terrain/slope`](../../nodes/terrain-slope/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `streets` | generator | Lays out streets. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `access_spacing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 250 | Joins to an existing road at least this far apart. (m) |
| `block_long` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | The plain grid's blocks: their long side. (m) |
| `block_short` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 80 | The plain grid's blocks: their short side. (m) |
| `connect_distance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | How far a street may reach to join a road. (m) |
| `connector_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | Areas larger than this get a connector through the middle, joined to roads at both ends. (ha) |
| `edge_offset` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | Along edges facing a road, the street inside them this far in (lots back onto the road between). (m) |
| `max_block` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50000 | Larger faces aren't blocks (farmland between arterials). (m²) |
| `max_slope` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | No streets on steeper land. (%) |
| `min_block` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2000 | Smaller faces of the reference network aren't blocks (traffic islands). (m²) |
| `min_blocks` | 20 | Fewer reference blocks than this nearby: the plain grid. |
| `plain` | off | Lay the plain grid even with reference streets (the grid baseline). |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1500 | How far around an area the reference streets describe it. (m) |
| `reserve` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16 | A local street's reserve. (m) |
| `slope_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | A connector's step costs its length × (1 + this × slope %). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
