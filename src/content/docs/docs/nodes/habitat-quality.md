---
title: "Habitat quality (InVEST)"
description: "InVEST's Habitat Quality model on a grid: each threat (urban land, farmland, roads) degrades habitat within its maximum distance of its nearest source, linearly or exponentially, by its weight and…"
editUrl: false
---

`habitat/quality`

InVEST's Habitat Quality model on a grid: each threat (urban land, farmland, roads) degrades habitat within its maximum distance of its nearest source, linearly or exponentially, by its weight and each land cover class's sensitivity, less where access is restricted; quality is habitat suitability × (1 − D^2.5 ÷ (D^2.5 + k^2.5)). As natcap.invest computes it since 3.12 (distances to the nearest threat). The tables are InVEST's own: a threats table (threat, max\_dist in metres, weight, decay, and optional source classes) and a sensitivity table (lucode, habitat, one column per threat); the built-in ones are for WorldCover's classes (habitat/README.md).

## How it works

InVEST's Habitat Quality (natcap.invest ≥ 3.12) on a grid: each threat's impact at the exact distance to its nearest source, linear or exponential to `max_dist`, weighted, times each class's sensitivity and the cell's `access`; quality `H × (1 − D^2.5 ÷ (D^2.5 + k^2.5))` with `half_saturation` k. Tables: InVEST's threats and sensitivity tables (`threats`, `sensitivity`), or the built-in ones for WorldCover. Cover as class codes (`cover`) or WorldCover shares (`cover_shares`, each class scored side by side; a threat's source where its classes cover `source_share`). Threats' sources where inputs are non-zero (`threat_1` … `threat_<threat_inputs>`, in the table's order) or their table's classes; a threat with neither is left out of the weights. Outputs by cell: `quality`, `degradation`, `habitat`, `quality_area` (ha); in all: habitat, quality-weighted area, mean quality and degradation, the degraded share.

## Inputs

| Port | Carries | |
|---|---|---|
| `cells` | grid layer | A grid (land cover per cell). |
| `global` | global layer | Run-wide values. |
| `cover` | f64 on cells | Land cover class code per cell, in the sensitivity table's lucodes (NaN: no data). Wire this or `cover_shares`. |
| `cover_shares` | \[f64; 11\] on cells | Land cover as shares of WorldCover's eleven classes per cell (land\_cover/change's `cover`). Wire this or `cover`. |
| `access` | f64 on cells | Accessibility, 0 (fully protected) to 1 (open): scales every threat's degradation. |
| `threat_1` | f64 on cells | The threats table's threat 1: a source where non-zero (as InVEST reads its threat rasters: roads rasterised, say). Unwired: the cells of its table's classes. |
| `threat_2` | f64 on cells | The threats table's threat 2: a source where non-zero (as InVEST reads its threat rasters: roads rasterised, say). Unwired: the cells of its table's classes. |
| `threat_3` | f64 on cells | The threats table's threat 3: a source where non-zero (as InVEST reads its threat rasters: roads rasterised, say). Unwired: the cells of its table's classes. |

## Outputs

| Port | Carries | |
|---|---|---|
| `quality` | f64 on cells | Habitat quality, 0–1. |
| `degradation` | f64 on cells | Degradation (the sum of the threats' impacts). |
| `habitat` | f64 on cells | Habitat suitability, 0–1. |
| `quality_area` | f64 on cells | Quality-weighted habitat in the cell, ha (quality × area: sums onto zones for habitat/connectivity). |
| `habitat_ha` | f64 on global | Habitat: each cell's area × its habitat suitability, ha. |
| `quality_ha` | f64 on global | Quality-weighted habitat: each cell's area × its habitat quality, ha. |
| `mean_quality` | f64 on global | Habitat quality per hectare of habitat (quality\_ha ÷ habitat\_ha). |
| `mean_degradation` | f64 on global | Degradation of habitat, weighted by habitat. |
| `degraded_share` | f64 on global | Share of habitat lost to degradation (1 − quality\_ha ÷ habitat\_ha). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `half_saturation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The half-saturation constant k: the degradation at which quality is halved. InVEST's guide: half the highest degradation in the landscape (about 0.5 with distance-based threats, which reach 1 next to every threat); its sample uses 0.05. |
| `sensitivity` |  | Sensitivity table (CSV, InVEST's columns: lucode, habitat, and one per threat). Empty: the built-in WorldCover table. |
| `source_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | With `cover_shares`: the share of a cell its threat's classes must cover for the cell to be the threat's source. |
| `threat_inputs` | 3 | How many threat inputs (`threat_1` on, in the threats table's order). |
| `threats` |  | Threats table (CSV, InVEST's columns: threat, max\_dist in metres, weight, decay; optional classes). Empty: the built-in WorldCover table (urban, cropland, roads). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
