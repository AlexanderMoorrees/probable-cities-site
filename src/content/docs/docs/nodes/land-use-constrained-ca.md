---
title: "Land use (constrained CA)"
description: "Urban growth on a grid: neighbourhood attraction decides where development goes, demand decides how much."
editUrl: false
---

`land_use/constrained_ca`

Urban growth on a grid: neighbourhood attraction decides where development goes, demand decides how much.

## Inputs

| Port | Carries | |
|---|---|---|
| `cells` | grid layer | The grid to simulate. |
| `global` | global layer | Run-wide values. |
| `initial_land_use` | u8 on cells | Land use at time zero (0 vacant, 1 urban, 2 excluded). |
| `suitability` | f32 on cells | Physical suitability for development, 0–1. |
| `allowed` | u8 on cells | 1 where development is permitted (zoning), 0 where it is not. |
| `demand` | f64 on global | Cells to develop this step. |

## Outputs

| Port | Carries | |
|---|---|---|
| `land_use` | u8 on cells | Current land use. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `demand_cells` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 200 | Cells developed per step when no demand input is connected. (cells/step) |
| `radius` | 2 | Neighbourhood radius in cells (square window). |
| `randomness` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Strength of the random term (0 = deterministic ranking). |
| `seed_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Attraction of cells with no urban neighbours (allows leapfrog growth). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
