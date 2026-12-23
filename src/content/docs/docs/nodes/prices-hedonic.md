---
title: "Prices (hedonic)"
description: "Dwelling prices and weekly rents by zone: a regional index driven by a trend and the housing pressure, times each zone's change in accessibility, heat and crowding since the start."
editUrl: false
---

`prices/hedonic`

Dwelling prices and weekly rents by zone: a regional index driven by a trend and the housing pressure, times each zone's change in accessibility, heat and crowding since the start.

## How it works

A zone's price is its starting price × a regional index × how its attributes changed since the first step: (accessibility ratio)^`access_elasticity` (Australian hedonic studies find 0.1–0.3) × exp(`heat_effect` × Δheat + `crowding_effect` × Δcrowding). The index grows by `trend` (4% a year, nominal; Melbourne's median house price rose about 5% a year in 2011–2021) + `pressure_response` × (pressure − its starting value) + a yearly shock (`volatility` 3%). Each starting value is taken, zone by zone, at the first step at which it is known: in a chain, delayed inputs carry their producers' starting values only from the first step, and crowding and pressure are unknown until housing arrives. `balanced_pressure` (default 0: that first value) gives the pressure at which the market is in balance instead, for a start that may not be. In the example, prices read accessibility relative to the mean, so the region's job growth doesn't raise every price. Rents follow their own index (`rent_trend` 2.5%, CPI rents, Melbourne). Missing starting prices come from the rent ÷ `gross_yield` (3.5%), then the mean. Because effects are measured from where each zone started, the model reproduces the data at the start whatever the coefficients.

With a regional market connected (`regional_price_index`, `regional_rent_index`), the index is the market's relative to its value at the start, and `trend`, the pressure response and the shock are unused.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `initial_price` | f64 on zones | Median dwelling price at the start, $ (e.g. Victorian property sales by suburb, or the ONS's median prices for small areas). Missing values come from the rent (÷ gross\_yield), else the mean of the others, else `price`. |
| `initial_rent` | f64 on zones | Median weekly rent at the start, $ (Census G02). Unconnected: price × gross\_yield ÷ 52. |
| `accessibility` | f64 on zones | Accessibility now (from accessibility; delayed). Only its change matters. |
| `heat` | f64 on zones | Heat now, °C above a cool reference (from surface and heat; delayed). |
| `crowding` | f64 on zones | People ÷ what the housing holds (from population; delayed). |
| `pressure` | f64 on global | Region's housing pressure (from population; delayed). |
| `regional_price_index` | f64 on global | The region's price index from a market model (Housing market's price\_index). Unconnected: the index follows `trend` and the pressure. |
| `regional_rent_index` | f64 on global | The region's rent index from a market model (Housing market's rent\_index). Unconnected: `rent_trend` and the pressure. |

## Outputs

| Port | Carries | |
|---|---|---|
| `price` | f64 on zones | Median dwelling price now, $. |
| `rent` | f64 on zones | Median weekly rent now, $. |
| `price_index` | f64 on global | Regional price index (1 at the start). |
| `rent_index` | f64 on global | Regional rent index (1 at the start). |
| `mean_price` | f64 on global | Mean of the zones' prices, $. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `access_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Price elasticity of accessibility (hedonic studies of Australian cities find 0.1–0.3). |
| `balanced_pressure` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Pressure at which prices and rents follow their trends. 0 takes the first pressure known (the start is in balance); 1 when the start may be out of balance, as in a year of unusual migration. |
| `crowding_effect` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Change in log price per unit rise in crowding. |
| `gross_yield` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.035 | Annual rent ÷ price, to fill rents or prices that are missing (Melbourne 2021: about 3% for houses, 4% for units). (1/yr) |
| `heat_effect` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.02 | Change in log price per °C of extra heat. (1/°C) |
| `pressure_response` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Extra price growth per unit rise in pressure since the start. |
| `price` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 800000 | Price where neither a price nor a rent is known (Greater Melbourne median house 2021 about $900,000, unit $600,000). ($) |
| `rent_pressure_response` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Extra rent growth per unit rise in pressure since the start. |
| `rent_trend` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.025 | Rent growth a year at steady pressure (ABS CPI rents, Melbourne, 2011–2021: about 2.5% a year). (1/yr) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `trend` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.04 | Price growth a year at steady pressure (nominal; Melbourne's median house price rose about 5% a year in 2011–2021, ABS Residential Property Price Indexes). (1/yr) |
| `volatility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Standard deviation of the yearly market shock. (1/yr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
