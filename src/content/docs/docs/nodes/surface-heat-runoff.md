---
title: "Surface (heat and runoff)"
description: "Sealed surfaces from urban land and housing density, the stormwater runoff they cause, and a land-surface heat proxy (sealed surfaces warm, trees and parks cool)."
editUrl: false
---

`surface/heat_runoff`

Sealed surfaces from urban land and housing density, the stormwater runoff they cause, and a land-surface heat proxy (sealed surfaces warm, trees and parks cool).

## How it works

Sealed share = urban share × (45% sealed at low density rising to 90% at 100 dwellings per urban hectare); tree and park cover cools but doesn't unseal (parks aren't urban land, and trees on urban land are in the sealed shares). Runoff coefficient 0.1 unsealed to 0.9 sealed (rational method), runoff volume for an hour of 20 mm/h rain, and a heat proxy: +5 °C for fully sealed land, −3 °C for full green cover (satellite studies of Melbourne find 4–8 °C between sealed and vegetated land on summer days). A raster surface-temperature model can replace it later.

DEA Land Cover's artificial surface as the urban share and the 2018 urban heat mapping's tree cover as the green share, next to Landsat surface temperature (masked for cloud, cloud shadow and 1 km around cloud, scenes of different days brought to one level) averaged over each SA2. With the defaults the model's heat follows the observed pattern (with one clear day for each place: correlation 0.77 with 5 January 2011, 0.54 with February 2021, 0.55–0.60 with the 2018 urban heat island), but its range is too narrow: SA2s differ by about 3 times the model's contrast on the hot 2011 day and 1.5 times in 2021. Across SA2s, each 10% of tree cover goes with 1.2–1.9 °C cooler surfaces and fully artificial land with 1.5–4.7 °C warmer, against the model's −0.3 and +2.25 °C (at low density). DEA's level 3 vegetation is no use as the green share: it counts dry grass and crops, which are as hot as suburbs in summer (with it the correlation is 0.64 and 0.44). The rest of the spread is what the model leaves out (distance from the bay, elevation, dry rural land) and the days themselves. Published studies agree that the proxy's tree cooling is too weak (below); it is left as it is so Greater Melbourne's results don't move.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones, grid cells or parcels (rows need an area). |
| `global` | global layer | Run-wide values. |
| `urban_share` | f64 on zones | Share of the row that is urban (from a land-use model). |
| `dwellings` | f64 on zones | Dwellings (from development), for density. Unconnected: low density. |
| `green_share` | f64 on zones | Share of tree and park cover. |

## Outputs

| Port | Carries | |
|---|---|---|
| `impervious` | f64 on zones | Share of the row that is sealed. |
| `runoff_coefficient` | f64 on zones | Share of rain that runs off. |
| `runoff_m3` | f64 on zones | Runoff from an hour of design rainfall, m³. |
| `heat` | f64 on zones | Land-surface temperature above a vegetated reference, °C. |
| `mean_heat` | f64 on global | Area-weighted mean heat, °C. |
| `total_runoff_m3` | f64 on global | Runoff from an hour of design rainfall, all rows, m³. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `density_high` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100 | Density at which urban land is as sealed as it gets. (dwellings/ha) |
| `green_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Tree and park cover when `green_share` isn't connected (Melbourne's tree canopy is about 15–20%). |
| `heat_green` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -3 | Cooling of full tree and park cover. (°C) |
| `heat_impervious` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | Surface heating of fully sealed land (satellite studies of Melbourne find 4–8 °C on summer days). (°C) |
| `impervious_high` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Sealed share of dense urban land (apartments, centres). |
| `impervious_low` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.45 | Sealed share of low-density urban land (Melbourne Water: 40–50% for detached housing). |
| `impervious_runoff` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Runoff coefficient of sealed surfaces. |
| `pervious_runoff` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Runoff coefficient of unsealed ground. |
| `rainfall` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Design rainfall intensity. (mm/h) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `urban_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Urban share when `urban_share` isn't connected. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
