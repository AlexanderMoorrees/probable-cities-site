---
title: "Housing submarkets"
description: "Rents and prices by dwelling type (and bedrooms) × ring, linked by substitution: renting households in five income quintiles choose among the segments by a nested logit (rings its nests) on rent and…"
editUrl: false
---

`market/submarkets`

Rents and prices by dwelling type (and bedrooms) × ring, linked by substitution: renting households in five income quintiles choose among the segments by a nested logit (rings its nests) on rent and condition, rents move with each segment's vacancy, and, with the region's rent index connected, the region sets their level and the segments their relatives. Condition falls as dwellings age and new ones arrive at 1, so a segment without new supply filters down to poorer households.

## How it works

Rents and prices by segment: dwelling type and bedrooms (`types`; the Rental Report's six by default) × ring (`rings`, each zone's `ring`). Renting households in the region's income quintiles (`renter_mix`) choose among the segments by a nested logit on rent and condition, the rings its nests (`nest`): rent weighs most with the poor (`rent_cost` × relative income^−`income_slope`) and condition is worth more to the rich (`quality`), so households sort by income. Constants set at the start make every segment hold its dwellings at the start's vacancy (natural, or the region's when held to it). Each quarter condition falls (`condition_decay`; refits restore some, `refit_rate`; or the zones' `condition` from the buildings' lifecycle), completions arrive new, households sort, and each segment's rent moves with its vacancy (`rent_vacancy`, the regional market's rule). With the region's `rent_index` connected (and its `region_vacancy`), the region sets the level and the balance of households and dwellings, and the segments the relatives; without it, `renters` (or `renter_growth`) against the dwellings set the level too. Prices: each segment's rent index × the region's price-to-rent ratio. A segment ageing alone filters down: with the defaults its occupants' income falls about 1.9% a year and its rent about 0.9% a year against the rest (Rosenthal 2014 measured 2.5% a year for rentals in the United States, 0.5% for owner-occupied). New lettings are `turnover` of occupied dwellings a year; with `affordable_rents` (a threshold by type at the start, moving with `support_index` or `support_growth`), the share of lettings at or below it, rents log-normal within a segment (`rent_spread`). Outputs by zone (rents by type: the zone's start rent × its segment's index) and by segment (rents, indexes, prices, vacancy, condition, dwellings, occupants' income, affordable share), with the region's lettings, affordable lettings and vacancy.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (SA2s or LGAs, US counties, England's local authorities). |
| `global` | global layer | Run-wide values. |
| `ring` | f64 on zones | Each zone's ring, 0 to `rings` − 1 (from the centre out, say); others are left out. |
| `stock` | \[f64; 6\] on zones | Rental dwellings by type at the start, in the order of `types` (e.g. the Census's renters by structure and bedrooms). Unconnected: `rental_dwellings` × `type_shares`. |
| `rental_dwellings` | f64 on zones | Rental dwellings at the start, when `stock` isn't connected. |
| `start_rent` | \[f64; 6\] on zones | Median weekly rents by type at the start, $ (the Rental Report's by LGA, or the ONS's monthly private rents by local authority, × 12 ÷ 52). A segment's start rent is its zones' mean by dwellings; a type with none takes its mean across rings; without any, rents are indexes (1 at the start). |
| `completions` | \[f64; 6\] on zones | Rental dwellings completed by type this step. |
| `demolitions` | \[f64; 6\] on zones | Rental dwellings demolished or leaving the rental stock by type this step. |
| `condition` | f64 on zones | Dwellings' mean condition now (1 new; from the buildings' lifecycle): where given, a segment's condition is its zones' mean by dwellings, in place of its own ageing. |
| `renters` | f64 on global | Renting households in the region now (from tenure). Unconnected: as many as the dwellings hold at natural vacancy at the start, growing by `renter_growth`. |
| `rent_index` | f64 on global | The region's rent index (from the regional market): the segments' mean is held to it, and the region's balance of households and dwellings is its own (the segments share the dwellings' renters at the region's vacancy). Unconnected: the segments' own, from `renters`. |
| `region_vacancy` | f64 on global | The region's rental vacancy (from the regional market), with its rent index connected. Unconnected: `natural_vacancy`. |
| `price_index` | f64 on global | The region's price index (from the regional market): with its rent index, each segment's price index is its rent index × the region's price-to-rent ratio. |
| `support_index` | f64 on global | Income support payments now as an index (a Time series of the payments' rates or the CPI): affordable rents move with it. Unconnected: `support_growth`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `rent` | \[f64; 6\] on zones | Median weekly rents by type now: the zone's start rent × its segment's index (where it has no start rent, the segment's). |
| `rent_index` | \[f64; 6\] on zones | Each type's rent index in the zone's ring (1 at the start). |
| `segment_rent` | \[f64; 6\] on global | Rents by segment now, ring-major ($ a week, or the index without start rents). |
| `segment_rent_index` | \[f64; 6\] on global | Rent index by segment (1 at the start). |
| `segment_price_index` | \[f64; 6\] on global | Price index by segment. |
| `segment_vacancy` | \[f64; 6\] on global | Vacancy by segment. |
| `segment_condition` | \[f64; 6\] on global | Mean condition by segment (1 new). |
| `segment_dwellings` | \[f64; 6\] on global | Rental dwellings by segment. |
| `occupant_income` | \[f64; 6\] on global | Occupants' mean income by segment, relative to all renters' (filtering: it falls as a segment ages). |
| `affordable_share` | \[f64; 6\] on global | Share of lettings affordable by segment (NaN without `affordable_rents`). |
| `lettings` | f64 on global | New lettings this step. |
| `affordable_lettings` | f64 on global | New lettings affordable this step. |
| `affordable_lettings_share` | f64 on global | Share of new lettings affordable. |
| `vacancy` | f64 on global | Rental vacancy across the segments. |
| `mean_rent_index` | f64 on global | The segments' mean rent index (weighted by start rents × dwellings). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `affordable_rents` |  | The most a letting of each type may cost to be affordable at the start, $ a week, in the order of `types` (the Rental Report: 30% of the gross income of a household on income support payments sized for the dwelling); empty: no affordability. |
| `condition_decay` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Condition lost a year (judgement; Rosenthal's filtering with the defaults). (1/yr) |
| `income_slope` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | How rent's weight falls with income, η: c × (income ÷ the mean)^(−η). With the defaults, a segment ageing alone filters down about 1.9% a year (Rosenthal 2014: 2.5% for rentals, 0.5% for owner-occupied, in the United States). |
| `income_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | Spread of log household incomes across the quintiles. |
| `natural_vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.024 | Natural rental vacancy (the regional market's default, Saunders and Tulip). |
| `nest` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Nesting within rings, μ: 1 a plain logit, lower more substitution between types in a ring than between rings (judgement until calibrated). |
| `quality` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Condition's weight in a household's choice, b (judgement; with `condition_decay` and `income_slope`, it sets the pace of filtering). |
| `refit_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Share of the condition lost restored by refits a year. (1/yr) |
| `rent_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Rent's weight in a household's choice at the renters' mean income, c: with the defaults (c weighs most with the poor, and within a ring by 1 ÷ `nest`), a segment's demand falls about 4% for each 1% rise in its rent (4.2 with one ring, 4.5 with four; judgement until calibrated). |
| `rent_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Spread of log rents among a segment's lettings around its median (judgement). |
| `rent_vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Fall in a segment's rent growth a year per unit of vacancy above natural (the regional market's κ). (1/yr) |
| `rental_dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Rental dwellings per zone when neither `stock` nor `rental_dwellings` is connected. (dwellings) |
| `renter_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Growth a year of renting households when `renters` isn't connected. (1/yr) |
| `renter_mix` | `{"Q1":0.28,"Q2":0.24,"Q3":0.2,"Q4":0.16,"Q5":0.12}` | Renting households by the region's income quintile (shares; judgement). |
| `ring` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Each zone's ring when `ring` isn't connected. |
| `rings` | 1 | Rings (or any grouping of zones): each type in each ring is a segment. |
| `start_condition` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | Dwellings' mean condition at the start when `condition` isn't connected (1 new; judgement: a stock some decades old on average). |
| `start_rents` |  | Median weekly rents by type at the start, $, in the order of `types`, for every zone without its own `start_rent` (the region's, say); empty: none. |
| `support_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Growth a year of income support when `support_index` isn't connected. (1/yr) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `turnover` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.33 | New lettings a year per occupied rental dwelling (about a third: some 200,000 bonds lodged a year for some 600,000 private rentals in the defaults' state; judgement). (1/yr) |
| `type_shares` | `0.18, 0.32, 0.08, 0.06, 0.25, 0.11` | Each type's share of a zone's rental dwellings when `stock` isn't connected (default: the Rental Report's metropolitan new lettings by type, June quarter 2016). |
| `types` | see the app | The segments' dwelling types, separated by commas (default: the Rental Report's six); their number sets the vector ports' widths. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
