---
title: "Surface (heat from observations)"
description: "As Surface (heat and runoff), but heat starts from an observed surface temperature (a summer day's satellite image, e.g."
editUrl: false
---

`surface/heat_observed`

As Surface (heat and runoff), but heat starts from an observed surface temperature (a summer day's satellite image, e.g. Landsat through Import raster) and changes only with sealing and tree cover: heat is relative to the region's average at the start, and the observation keeps what the proxy leaves out (the bay, elevation, dry rural land). Rows with no observation start from the proxy.

## How it works

The same sealing and runoff, but heat starts from an observed surface temperature (`observed_temp`, °C on a summer day, e.g. Landsat through Import raster) and changes only with sealing and tree cover:

```text
heat = (observed − its area-weighted mean at the start)
       + heat_impervious × (impervious − impervious at the start)
       + heat_green × (green_share − green_share at the start)
```

Heat is therefore relative to the region's average at the start (the day's weather drops out, `mean_heat` starts at 0), and what the proxy leaves out (the bay, elevation, dry rural land) stays in the starting pattern instead of being fitted into coefficients. Rows without an observation start from the proxy, relative to its own mean. The start is taken when the land inputs are first known. The coefficients come from published studies, not from fitting the observations; both are uncertain, so they can be given distributions:

- `heat_green` −14 °C from no to full tree cover (−10 to −18): Victoria's 2018 urban heat island report (Landsat 8, 55,603 mesh blocks) finds −0.15 to −0.18 °C per 1% tree cover for trees 3–10 m and over 15 m; the CRC for Water Sensitive Cities (airborne, inner Melbourne, February 2012) about −1 °C per 10% vegetation.
- `heat_impervious` +4 °C from unsealed to fully sealed (2.5–6): 0.022 °C per 1% impervious surface on average over the year across 682 cities (Environmental Research Letters, 2021), more in temperate summers; Melbourne studies 4–8 °C between sealed and vegetated land.

Most of that is the starting pattern; land cover changed little in ten years (0.1 °C a SA2 on average at the default coefficients, at most 1.1 °C). With several days the change begins to show: where land was sealed, the observed surface warmed (correlation 0.30 with the change in sealing), at about 11 °C per full sealing, or 5 °C per fully built-up share at the low density the example assumes; so the coefficient may be at the top of the published range or above it. The error barely moves for coefficients from 0 to 16, so it stays at the published value.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones, grid cells or parcels (rows need an area). |
| `global` | global layer | Run-wide values. |
| `urban_share` | f64 on zones | Share of the row that is urban (from a land-use model). |
| `dwellings` | f64 on zones | Dwellings (from development), for density. Unconnected: low density. |
| `green_share` | f64 on zones | Share of tree and park cover. |
| `observed_temp` | f64 on zones | Observed daytime surface temperature on a summer day, °C (any level: only differences between rows are used). Missing: the proxy. |

## Outputs

| Port | Carries | |
|---|---|---|
| `impervious` | f64 on zones | Share of the row that is sealed. |
| `runoff_coefficient` | f64 on zones | Share of rain that runs off. |
| `runoff_m3` | f64 on zones | Runoff from an hour of design rainfall, m³. |
| `heat` | f64 on zones | Land-surface temperature above the region's average at the start, °C. |
| `mean_heat` | f64 on global | Area-weighted mean heat, °C. |
| `total_runoff_m3` | f64 on global | Runoff from an hour of design rainfall, all rows, m³. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `density_high` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100 | Density at which urban land is as sealed as it gets. (dwellings/ha) |
| `green_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Tree and park cover when `green_share` isn't connected (Melbourne's tree canopy is about 15–20%). |
| `heat_green` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -14 | Surface cooling as tree cover goes from none to full (Melbourne's mesh blocks, Landsat 2018: −0.15 to −0.18 °C per 1% tree cover; inner Melbourne, airborne: about −1 °C per 10% vegetation). Uncertain: −10 to −18. (°C) |
| `heat_impervious` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | Surface warming as land goes from unsealed to fully sealed (global cities: 0.022 °C per 1% impervious on average over the year, more in temperate summers; Melbourne studies 4–8 °C between sealed and vegetated land). Uncertain: 2.5–6. (°C) |
| `impervious_high` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Sealed share of dense urban land (apartments, centres). |
| `impervious_low` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.45 | Sealed share of low-density urban land (Melbourne Water: 40–50% for detached housing). |
| `impervious_runoff` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Runoff coefficient of sealed surfaces. |
| `pervious_runoff` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Runoff coefficient of unsealed ground. |
| `rainfall` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Design rainfall intensity. (mm/h) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `urban_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Urban share when `urban_share` isn't connected. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
