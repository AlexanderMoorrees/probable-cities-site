---
title: "Land cover change"
description: "Land cover as shares of ESA WorldCover's eleven classes, changing with development, yearly transitions and tree canopy: land made urban (a land use model's new urban hectares, or new dwellings × land…"
editUrl: false
---

`land_cover/change`

Land cover as shares of ESA WorldCover's eleven classes, changing with development, yearly transitions and tree canopy: land made urban (a land use model's new urban hectares, or new dwellings × land per dwelling) is taken from the convertible classes in proportion to their unprotected area and becomes the composition of new urban land; transitions move shares between classes on unprotected land; where vegetation/canopy's canopy is wired, tree cover follows it.

## How it works

Shares by row from `cover` (WorldCover's eleven; rows without are left alone). Each step, land made urban (`new_urban_ha`, or new `dwellings` beyond the most there have been × `land_per_dwelling`) is taken from the `convertible` classes in proportion to what each has beyond its locked share (the `protected` share of each class as the start had it, and the gardens development made), and becomes `new_urban_cover`; then yearly `transitions` between classes on unlocked land; then, with `tree_share` wired (vegetation/canopy's canopy, a delayed edge), tree cover follows the canopy (trees planted on grassland first, trees lost leaving grassland). Outputs: `cover`, `built_up`, `tree`, `green` (surface heat's green share), `class` (the dominant class's code, for habitat quality), `converted_ha` and `tree_lost_ha` (the canopy's), area by class, and totals.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones, parcels or grid cells (rows need an area). |
| `global` | global layer | Run-wide values. |
| `cover` | \[f64; 11\] on zones | The start's land cover: shares of WorldCover's eleven classes (city/land\_cover's `cover`, or a raster's classes aggregated). |
| `new_urban_ha` | f64 on zones | Land made urban this step, ha (land\_use/area\_ca's `new_urban_ha` summed onto rows). Unwired: new dwellings × land per dwelling. |
| `dwellings` | f64 on zones | Dwellings, when `new_urban_ha` isn't wired: each new one takes `land_per_dwelling`. |
| `tree_share` | f64 on zones | Tree canopy as a share of the row (vegetation/canopy's `canopy`): tree cover follows it. |
| `protected` | f64 on zones | Share of the row development and transitions can't take (reserves, conservation zones). |

## Outputs

| Port | Carries | |
|---|---|---|
| `cover` | \[f64; 11\] on zones | Land cover now: shares of WorldCover's eleven classes. |
| `built_up` | f64 on zones | Built-up share. |
| `tree` | f64 on zones | Tree cover share. |
| `green` | f64 on zones | Tree cover, shrubland and grassland share (surface heat's `green_share`). |
| `class` | f64 on zones | The largest class's WorldCover code (habitat/quality's `cover`). |
| `converted_ha` | f64 on zones | Land developed this step, ha. |
| `tree_lost_ha` | f64 on zones | Tree cover developed this step, ha (vegetation/canopy's `tree_lost_ha`). |
| `area_by_class` | \[f64; 11\] on global | Each class's area, ha. |
| `built_up_ha` | f64 on global | Built-up land, ha. |
| `tree_ha` | f64 on global | Tree cover, ha. |
| `developed_ha` | f64 on global | Land developed this step, all rows, ha. |
| `natural_lost_ha` | f64 on global | Tree cover, shrubland, grassland and wetland developed this step, ha. |
| `developed_total_ha` | f64 on global | Land developed since the start, ha. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `convertible` | `cropland, grassland, shrubland, bare, tree_cover` | Classes development takes, in proportion to their unprotected area (water and wetlands aren't built on). |
| `land_per_dwelling` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 600 | Land a new dwelling takes, with its share of roads and open space, when `new_urban_ha` isn't wired (600 m²: about 17 dwellings a gross hectare). (m²) |
| `new_urban_cover` | `built_up 0.7, grassland 0.25, tree_cover 0.05` | What newly urban land is covered by: 'class share, …' (roofs, roads and paving built-up; gardens and reserves grass and trees). |
| `protected` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Protected share when `protected` isn't wired. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `transitions` |  | Yearly rates between classes on unprotected land: `from -> to rate; …` (e.g. 'cropland -> grassland 0.01'). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
