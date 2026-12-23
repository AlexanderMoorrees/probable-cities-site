---
title: "Productivity (agglomeration)"
description: "Productivity by zone and sector from effective density, the jobs within reach each discounted by distance: Σ jobs ÷ km^'decay', the zone's own at two thirds of the radius of a circle of its area…"
editUrl: false
---

`productivity/agglomeration`

Productivity by zone and sector from effective density, the jobs within reach each discounted by distance: Σ jobs ÷ km^`decay`, the zone's own at two thirds of the radius of a circle of its area (Graham 2007), or an accessibility model's jobs within reach. Productivity is (effective density ÷ the start's)^elasticity, and a zone's level against the region's (its effective density ÷ the region's geometric mean, weighted by jobs)^elasticity. Elasticities are by sector: the meta-analyses put them at 0.015–0.039 (Donovan et al. 2024), larger for services (Melo et al. 2009). Writes the region's productivity by sector (for the economy's output per job), wages by zone and the gain in output a year since the start (the wider economic benefit appraisal counts).

## How it works

Productivity by zone and sector each year from effective density: the jobs within reach, each over its distance in km to the power `decay` (1, Graham 2007), a zone's own at two thirds of the radius of a circle of its area (at least 50 m), zones beyond `radius` left out; or an accessibility model's jobs within reach (`effective_density`). Productivity is (effective density ÷ the start's)^elasticity, by sector (`elasticity`, one for all or one per sector; 0.03, the middle of Donovan et al.'s 2024 meta-analysis range of 0.015–0.039); a zone's level against the region's now is (its effective density ÷ the region's geometric mean, weighted by the sector's jobs)^elasticity. Writes the region's productivity by sector (jobs-weighted, relative to the start: the economy's `productivity_index`), and with `value_per_job` (the economy's wages or output a job by sector) wages by zone (adding up to the region's) and the gain in output a year since the start (Σ jobs × value × (productivity − 1), the wider benefit appraisal counts).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells). |
| `global` | global layer | Run-wide values. |
| `jobs` | f64 on zones | Jobs by sector now (from employment). |
| `effective_density` | f64 on zones | Jobs within reach from an accessibility model (by public transport or road), in place of the model's own by distance. Unconnected or missing: by distance. |
| `value_per_job` | f64 on global | Output (value added) a job by sector a year, from the economy, or wages a job: for wages by zone and the gain. Unconnected: those are unknown (NaN). |

## Outputs

| Port | Carries | |
|---|---|---|
| `effective_density` | f64 on zones | Jobs within reach, discounted by distance (jobs per km^`decay`), or the accessibility model's. |
| `productivity` | f64 on zones | Productivity by sector relative to the start: (effective density ÷ the start's)^elasticity. |
| `productivity_level` | f64 on zones | Productivity by sector relative to the region's now: (effective density ÷ the region's geometric mean, weighted by the sector's jobs)^elasticity. |
| `region_productivity` | f64 on global | The region's productivity by sector relative to the start (its jobs' mean): for the economy's `productivity_index`. |
| `wages` | f64 on zones | Wages (or output) paid by the zone's jobs a year: jobs × `value_per_job` × the zone's level relative to the sector's mean, so the zones add up to the region's. |
| `gain` | f64 on global | Output a year gained from effective density's change since the start: Σ jobs × `value_per_job` × (productivity − 1). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `decay` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Distance's power in effective density (1: jobs count inversely with distance, Graham 2007). |
| `elasticity` | `0.03` | Productivity's elasticity to effective density, by sector (one for all, or one per sector). Meta-analyses: 0.015–0.039 (Donovan et al. 2024), larger for services than manufacturing (Melo et al. 2009). |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Zones farther than this don't count (0: every zone). Keeps large grids quick. (m) |
| `sectors` | 1 | Number of sectors (the width of `jobs`). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
