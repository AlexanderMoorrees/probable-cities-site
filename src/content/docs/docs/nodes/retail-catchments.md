---
title: "Retail catchments"
description: "Retail spending shared between centres by a Huff model: each zone's residents spend by category, and each zone with retail floor space gets the share A^α d^−β ÷ Σ A^α d^−β (Huff 1963), with A its…"
editUrl: false
---

`retail/catchments`

Retail spending shared between centres by a Huff model: each zone's residents spend by category, and each zone with retail floor space gets the share A^α d^−β ÷ Σ A^α d^−β (Huff 1963), with A its floor space and d the distance (a zone's own at two thirds of the radius of a circle of its area), the distance exponent by category. Visitors' and outside workers' spending is shared by attraction alone. Writes turnover by zone and category, sales per m², their viability against a threshold, and the floor space the turnover supports at it (for a commercial space market's demand).

## How it works

Residents' retail spending by category (`spending`, or population × `spending_per_person` × `category_shares`, growing by `spending_growth`, scaled to `region_spending` when connected, less `leakage`) shared each year between zones with floor space by a Huff model: P_ij = A_j^α d_ij^−β ÷ Σ_k A_k^α d_ik^−β, A the floor space (α 1, Huff 1963), d the distance between centres (a zone's own as above), β by category (`distance_exponent`, 2: Esri's guidance, 1.5–2), zones beyond `radius` left out. Spending by visitors and outside workers (`external_spending`) is shared by attraction alone. Writes turnover by zone and category, sales per m², viability against `viable_density` (0: the region's sales density at the start, rising with `price_index`), the floor space each zone's turnover supports at it (`supportable_space`, for a space market's `space_demand`), the region's turnover and spending lost (beyond reach, or leakage).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (blocks, census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `floor_space` | f64 on zones | Retail floor space now (m²; from a commercial space market's `stock`, delayed, or a land use survey). |
| `spending` | f64 on zones | Residents' retail spending a year by category. Unconnected or missing: population × `spending_per_person` × `category_shares`. |
| `population` | f64 on zones | Residents now, where `spending` isn't given. |
| `region_spending` | f64 on global | The region's residents' retail spending a year by category now (household consumption, from the economy): the zones' spending is scaled to add up to it. Unconnected or missing: as given. |
| `external_spending` | f64 on global | Spending a year by people from outside the zones (visitors, workers living elsewhere) by category, shared by attraction alone. Unconnected or missing: none. |
| `price_index` | f64 on global | Consumer prices, any index, taken relative to its first value: the viable sales density and the spending per person rise with them. Unconnected: unchanged. |

## Outputs

| Port | Carries | |
|---|---|---|
| `turnover` | f64 on zones | Retail turnover a year by category. |
| `total_turnover` | f64 on zones | Retail turnover a year, all categories. |
| `sales_density` | f64 on zones | Turnover a year per m² of floor space (NaN without floor space). |
| `viability` | f64 on zones | Sales density ÷ the viable density (below 1: the zone's shops trade below the threshold; NaN until known). |
| `supportable_space` | f64 on zones | Floor space the zone's turnover supports at the viable density (m²; NaN until known): for a commercial space market's `space_demand`. |
| `region_turnover` | f64 on global | Turnover a year in the region by category. |
| `lost_spending` | f64 on global | Residents' spending a year that reached no floor space, all categories (within `radius` of none, or leakage). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `attraction_exponent` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Floor space's power in a zone's attraction (α). |
| `categories` | 1 | Number of spending categories (the width of `spending`). |
| `category_shares` | `1` | Each category's share of the spending per person (normalised to add up to 1; one value: equal shares). |
| `distance_exponent` | `2` | Distance's power by category (β; one for all, or one per category): larger for everyday goods, smaller for comparison goods. |
| `leakage` | `0` | Share of residents' spending by category made outside the zones or online (one for all, or one per category). |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Zones farther than this from a resident's zone get none of the spending (0: every zone). (m) |
| `spending_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Real growth a year in each resident's spending, where `region_spending` isn't connected (incomes rising, say). (1/yr) |
| `spending_per_person` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 21000 | Retail spending a resident a year in the start's money (rising with `price_index`), where `spending` isn't given. ($/yr) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `viable_density` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Turnover a year per m² at which shops trade viably, in the start's money (0: the region's sales density at the start). ($/m²/yr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
