---
title: "Habitat connectivity (PC)"
description: "The probability of connectivity between habitat patches (Saura and Pascual-Hortal 2007): dispersal crosses a gap with probability exp(−κ gap), κ set by the chance at the dispersal distance, along the…"
editUrl: false
---

`habitat/connectivity`

The probability of connectivity between habitat patches (Saura and Pascual-Hortal 2007): dispersal crosses a gap with probability exp(−κ gap), κ set by the chance at the dispersal distance, along the best path through other patches; PC = Σ a\_i a\_j p\*\_ij ÷ A\_L², the equivalent connected area EC = √(Σ a\_i a\_j p\*\_ij), and each patch's importance dPC, the percentage of PC lost without it. Patches are the layer's rows, or on a grid the groups of touching cells with habitat. Corridors scale the gap between two rows.

## How it works

Saura and Pascual-Hortal's probability of connectivity over patches with `habitat` (ha): a layer's rows, or on a grid the eight-connected groups of cells at `patch_threshold` or more. Direct probabilities fall exponentially with the gap (centres less equivalent radii: of the habitat, or on a grid of the patch's cells), `probability` at `dispersal_distance`; the best path's product; PC, the equivalent connected area EC and its share of the habitat; each patch's importance (dPC, by removal up to `importance_limit` patches). `corridors` (pairs of entity ids) shrink a gap to `corridor_factor`.

## Inputs

| Port | Carries | |
|---|---|---|
| `patches` | layer | Patches: a layer's rows (zones, parcels, habitat polygons), or a grid's cells. |
| `global` | global layer | Run-wide values. |
| `habitat` | f64 on patches | Habitat in each row, ha (habitat/quality's `quality_area`, summed onto zones, say). |

## Outputs

| Port | Carries | |
|---|---|---|
| `importance` | f64 on patches | The patch's importance, dPC: % of PC lost without it (on a grid, each cell its patch's; NaN outside patches). |
| `patch` | f64 on patches | The patch the row belongs to (on a grid: its group of cells; NaN outside). |
| `pc` | f64 on global | The probability of connectivity, PC (0–1). |
| `ec_ha` | f64 on global | Equivalent connected area, EC: the area of one patch as connected as the whole, ha. |
| `habitat_ha` | f64 on global | Habitat in the patches counted, ha. |
| `patches` | f64 on global | Patches counted. |
| `ec_share` | f64 on global | EC ÷ habitat: 1 if every patch reached every other for certain. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `corridor_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | A corridor's gap as a share of the straight gap. |
| `corridors` |  | Corridors between rows, by entity id: 'a-b, c-d'. Each scales the gap between the two by `corridor_factor`. |
| `dispersal_distance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | The distance at which a gap is crossed with probability `probability`. Species groups differ by orders of magnitude (small ground-dwelling fauna hundreds of metres, many birds kilometres): uncertain. (m) |
| `importance_limit` | 150 | With at most this many patches, importance is found by removing each in turn; beyond it, only its own habitat and flows count (a lower bound). |
| `landscape_area` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The landscape's area A\_L. 0: the layer's area (its rows' areas, or the grid's). (ha) |
| `max_patches` | 3000 | The most patches: the largest are kept. |
| `min_habitat` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Patches with less habitat are left out. (ha) |
| `min_probability` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.001 | Direct links less likely than this are left out (they would hardly change PC). |
| `patch_threshold` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | On a grid: a cell is in a patch where its habitat is at least this share of its area. |
| `probability` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The chance of crossing a gap of the dispersal distance (the median dispersal distance, as Saura and Pascual-Hortal's applications often set it). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
