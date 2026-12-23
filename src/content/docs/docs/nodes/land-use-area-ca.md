---
title: "Land use (area-based CA)"
description: "Urban growth on a grid of any cell size or on polygons such as parcels: neighbourhood attraction decides where development goes, a demand in hectares a year decides how much."
editUrl: false
---

`land_use/area_ca`

Urban growth on a grid of any cell size or on polygons such as parcels: neighbourhood attraction decides where development goes, a demand in hectares a year decides how much. Parameters are in metres and hectares, so they mean the same at every resolution.

## How it works

The constrained cellular automaton of [`land_use/constrained_ca`](../../nodes/land-use-constrained-ca/), on any layer with area: a grid at any cell size, or polygons such as parcels. Each step, every vacant, allowed row gets a potential, suitability × (seed weight + urban share of its neighbourhood) × a random term, and rows are developed in order of potential until their area meets the demand.

- **Units.** `demand_ha` is hectares a year (or connect a model: with yearly steps, the population model's `new_cells` with `persons_per_cell` set to people per hectare gives hectares). It is named apart from the cell-based CA's `demand` (cells per step), so switching variants drops that connection rather than keeping it with different units. `radius` is metres: on a grid, a square window of radius ÷ cell size cells (at least one); on polygons, every row whose centroid is within the radius, weighted by area.
- **Allocation.** On a grid, the nearest whole number of cells; on polygons, rows in order of potential, each taken if it brings the total no more than half its area past the target. What is over or under carries over to the next step, so over a run the developed area matches the demand to within half a row.
- **Outputs.** `land_use` (0 vacant, 1 urban, 2 excluded), `developed_ha` (this step) and `urban_ha`.
- **Same as the cell-based CA.** On a grid with no randomness, it develops exactly the cells [`land_use/constrained_ca`](../../nodes/land-use-constrained-ca/) would (tested).



## Inputs

| Port | Carries | |
|---|---|---|
| `cells` | layer | The layer to simulate: a grid, or polygons such as parcels. |
| `global` | global layer | Run-wide values. |
| `initial_land_use` | u8 on cells | Land use at time zero (0 vacant, 1 urban, 2 excluded). |
| `suitability` | f32 on cells | Physical suitability for development, 0–1. |
| `allowed` | u8 on cells | 1 where development is permitted (zoning), 0 where it is not. |
| `demand_ha` | f64 on global | Hectares to develop per year (not cells per step: switching from the cell-based CA drops this connection). |

## Outputs

| Port | Carries | |
|---|---|---|
| `land_use` | u8 on cells | Current land use. |
| `developed_ha` | f64 on global | Hectares developed this step. |
| `urban_ha` | f64 on global | Urban hectares now. |
| `urban` | f64 on cells | 1 where urban, 0 elsewhere: averaged onto zones it gives their urban share. |
| `new_urban_ha` | f64 on cells | Hectares made urban this step (summed onto zones, for greenfield development). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `demand_ha` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50 | Hectares developed per year when no demand input is connected. (ha/yr) |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 500 | Neighbourhood radius. (m) |
| `randomness` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Strength of the random term (0 = deterministic ranking). |
| `seed_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Attraction of rows with no urban neighbours (allows leapfrog growth). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
