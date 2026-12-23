---
title: "Flood damage"
description: "Flood damage by row: each return period's depth over the dwellings' floors, through a depth–damage function (the JRC's global functions, Huizinga et al."
editUrl: false
---

`hazard/damage`

Flood damage by row: each return period's depth over the dwellings' floors, through a depth–damage function (the JRC's global functions, Huizinga et al. 2017), × their value; the expected annual damage over the return periods; the dwellings and people where the exposure flood is deep; the dwellings in flood overlays, those added there since the start (with raised floors, `raise_new_m`) and those bought back (`retreat`); and the insurance premium the expected loss implies. Rows are best cells (the flood's grid, dwellings apportioned onto it), so depths and dwellings meet where they are.

## How it works

By row (grid cells, with dwellings apportioned onto them, are best): each return period's depth over the floors (`floor_height_m`) on the share of the value a flood reaches (`ground_share`) through a depth–damage `curve` (built in: the JRC's global functions, `flood_<asset>_<continent>`, with their standard deviations, `damage_z` of them from the mean, tapering to none at no depth), × the dwellings' `value` (unwired, `value_per_dwelling` each); the expected annual damage over the return periods (trapezoids over the chance a year, the rarest flood's damage held beyond it). Dwellings added since the start in `overlay` have floors `raise_new_m` higher; `retreat` of the start's dwellings in overlays are bought back. Outputs: damage by return period, `ead` and growth's share (`ead_growth`), dwellings and people where the `exposure_return_period` flood is deeper than `exposed_depth`, dwellings in overlays and added there, and the `premium` a dwelling, `ead` ÷ the dwellings left after retreat × (1 + `insurance_loading`; `premiums`, the row's, sums onto zones), which [`affordability/housing_stress`](../../nodes/affordability-housing-stress/) adds to buyers' repayments (`insurance`).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Rows with depths: grid cells (best), parcels or zones. |
| `global` | global layer | Run-wide values. |
| `depth` | \[f64; 8\] on zones | Flood depth by return period, m (a flood model's `depth`). |
| `return_periods` | \[f64; 8\] on global | The depths' return periods, years (the flood model's). Unwired: the `return_periods` parameter's. |
| `dwellings` | f64 on zones | Dwellings (from development, apportioned onto the rows). |
| `people` | f64 on zones | People living there (from population). |
| `value` | f64 on zones | What the dwellings would cost to replace, with contents, $ (the buildings' values). Unwired: dwellings × `value_per_dwelling`. |
| `overlay` | f64 on zones | Share of the row in flood overlays (planning's flood controls). |
| `ground_share` | f64 on zones | Share of the dwellings' value a flood reaches: their ground floors' (1 for houses; an apartment tower's ground floor's share of its dwellings). |
| `retreat` | f64 on global | Share of the start's dwellings in overlays bought back and gone (a policy's path, from a time series). |
| `damage_z` | f64 on global | Standard deviations from the depth–damage function (a normal distribution on it carries the function's spread). |

## Outputs

| Port | Carries | |
|---|---|---|
| `damage` | \[f64; 8\] on zones | Damage by return period, $. |
| `ead` | f64 on zones | Expected annual damage, $ a year. |
| `ead_growth` | f64 on zones | Expected annual damage of the dwellings added since the start, $ a year. |
| `exposed_dwellings` | f64 on zones | Dwellings where the exposure flood is deeper than `exposed_depth`. |
| `exposed_people` | f64 on zones | People there. |
| `overlay_dwellings` | f64 on zones | Dwellings in flood overlays (after any retreat). |
| `overlay_added` | f64 on zones | Dwellings added in flood overlays since the start. |
| `premium` | f64 on zones | Flood insurance premium a dwelling left after any retreat, $ a year (affordability's `insurance`), on this layer's rows. |
| `premiums` | f64 on zones | The row's premiums, $ a year: sum them onto zones and divide by the zones' dwellings for a zone's premium a dwelling (an average of `premium` would weight rows by area). |
| `ead_total` | f64 on global | Expected annual damage, all rows, $ a year. |
| `ead_growth_total` | f64 on global | Expected annual damage of the dwellings added since the start, all rows, $ a year. |
| `exposed_dwellings_total` | f64 on global | Dwellings where the exposure flood is deeper than `exposed_depth`. |
| `exposed_people_total` | f64 on global | People there. |
| `overlay_dwellings_total` | f64 on global | Dwellings in flood overlays. |
| `overlay_added_total` | f64 on global | Dwellings added in flood overlays since the start. |
| `retreated_total` | f64 on global | Dwellings in overlays bought back and gone. |
| `damage_total` | \[f64; 8\] on global | Damage by return period, all rows, $. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `curve` | `flood_residential_oceania` | Depth–damage function: built in (impacts/damage.ron: flood\_\<asset>\_\<continent>, the JRC's), or 'file#name'. |
| `damage_z` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Standard deviations from the function when `damage_z` isn't wired (0: the function; give it a normal distribution for its spread). |
| `exposed_depth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Depth from which a row's dwellings and people count as exposed. (m) |
| `exposure_return_period` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100 | The flood whose depths count the dwellings and people exposed (the nearest return period given). (yr) |
| `floor_height_m` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Height of floors above the ground: the depth the function reads is the water's over the floor. (m) |
| `ground_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Share of the value a flood reaches when `ground_share` isn't wired. |
| `insurance_loading` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | Premium ÷ expected loss − 1: insurers' expenses, profit and reinsurance (claims of about 60% of premiums). |
| `raise_new_m` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | How much higher the floors of dwellings added in flood overlays since the start stand (the overlay's floor level above the 1% flood with its freeboard, say). (m) |
| `retreat` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Share bought back when `retreat` isn't wired. |
| `return_periods` | `63.2%, 20%, 10%, 5%, 2%, 1%, 0.5%, 0.2%` | Return periods of the depths, years ('10, 1%, …'): how many sets the width of `depth` (the flood model's count); their values when `return_periods` isn't wired (hazard/flood\_rainfall's built-in storms' by default). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `value_per_dwelling` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 150000 | Value at risk a dwelling when `value` isn't wired: its depreciated structure and contents. ($) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
