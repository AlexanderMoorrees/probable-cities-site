---
title: "Residual land values"
description: "What developers can pay for land for each type of dwelling (the value of a new dwelling less GST, construction, charges, finance over the pipeline's duration and the developer's margin), the share of…"
editUrl: false
---

`land/residual_value`

What developers can pay for land for each type of dwelling (the value of a new dwelling less GST, construction, charges, finance over the pipeline's duration and the developer's margin), the share of sites where that beats what the land is worth now, and the gap between house prices and the marginal cost of supply (Kendall and Tulip). Charges: development contributions, the growth areas contribution, windfall gains tax on rezoning.

## How it works

By zone and type: the most a developer can pay for a dwelling's land, (value net of GST ÷ (1 + margin) − (cost + charges)(1 + r·d·s)) ÷ (1 + r·d), with the duration from the pipeline and charges by date (development contributions, the growth areas infrastructure contribution, the windfall gains tax on rezoning uplift); the share of sites where it beats what owners need (log-normal across a zone's sites), houses' rebuild feasibility, greenfield lots' feasibility against englobo land, and Kendall and Tulip's price over marginal cost (by zone and for the region).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs), grid cells or parcels). |
| `global` | global layer | Run-wide values. |
| `price_house` | f64 on zones | Median price of a house now, $ (from prices, or sales data). Missing (NaN or 0): the unit price ÷ `unit_ratio`, or the region's mean where both are missing. |
| `price_unit` | f64 on zones | Median price of a unit or apartment now, $. Missing (NaN or 0): the house price × `unit_ratio`. |
| `existing_value` | f64 on zones | Value of what stands on a typical redevelopment site now, $. Unconnected: the house price. |
| `structure` | f64 on zones | Value of an existing house's structure now, $. Unconnected: `structure_value` × the cost index. |
| `greenfield` | f64 on zones | Share of the zone's room for houses on greenfield land, 0–1. |
| `yield` | \[f64; 3\] on zones | Dwellings per redevelopment site by type (houses: 1). Unconnected: the `yield_*` parameters. A rise after `windfall_from` is a rezoning, taxed on the uplift. |
| `weight` | f64 on zones | Weight of each zone in the region's means (e.g. detached houses). |
| `price_index` | f64 on global | Factor on the zones' prices (a regional index, when the zones' prices are the start's). |
| `cost_index` | f64 on global | Construction cost index, nominal, 1 at the start (from Construction capacity). |
| `rate` | f64 on global | An interest rate a year (e.g. Credit's mortgage rate): development finance costs it + `finance_spread`. Unconnected: `finance_rate`. |
| `duration` | \[f64; 3\] on global | Months from application to completion by type (from the Development pipeline). Unconnected: the `months_*` parameters. |

## Outputs

| Port | Carries | |
|---|---|---|
| `rebuild` | f64 on zones | Share of detached houses where knocking down and rebuilding pays: a new house's value against the existing house's price plus construction and demolition (for the Development pipeline's `rebuild_feasible`). |
| `residual` | \[f64; 3\] on zones | Residual land value per dwelling by type, $ (negative: not viable at any land price). |
| `feasible` | \[f64; 3\] on zones | Share of each type's sites where the residual beats what the land is worth now (for the Development pipeline's `feasible`). |
| `value` | \[f64; 3\] on zones | Value of a new dwelling by type, $, before GST. |
| `charges` | \[f64; 3\] on zones | Charges per dwelling by type, $. |
| `gap` | f64 on zones | House price ÷ the marginal cost of supply (structure + marginal land) − 1 (Kendall and Tulip). |
| `zoning_effect` | f64 on zones | House price − structure − marginal land, $. |
| `land_value` | f64 on zones | House price − structure, $. |
| `mean_gap` | f64 on global | The zones' gap, by `weight`: the region's price ÷ its marginal cost − 1 (weighted totals). |
| `zoning_share` | f64 on global | The zoning effect as a share of price, the region's (weighted totals). |
| `mean_feasible` | \[f64; 3\] on global | Feasible share by type, the region's (by `weight`). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `contribution_greenfield` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20000 | Development contributions per greenfield dwelling (infrastructure contributions plans), at the start's prices. ($) |
| `contribution_infill` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5000 | Development contributions per infill dwelling, at the start's prices. ($) |
| `cost_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 400000 | Construction of an apartment at the start's prices. ($) |
| `cost_greenfield` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 300000 | A project home's construction contract on a greenfield lot, at the start's prices (with the cost index): the lot developer sells the lot, a builder builds the house. ($) |
| `cost_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 380000 | Construction of a new house at the start's prices (as Construction capacity's). ($) |
| `cost_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 330000 | Construction of a medium density dwelling at the start's prices. ($) |
| `demolition` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30000 | Demolishing a house for a rebuild, at the start's prices. ($) |
| `englobo_value` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50000 | Greenfield land per lot before development, at the start (broadacre land zoned for housing). ($) |
| `finance_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Development finance rate a year when `rate` isn't connected. (1/yr) |
| `finance_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Average share of construction and charges outstanding over the duration (spent through it). |
| `finance_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Development finance over the rate connected. (1/yr) |
| `gaic` | see the app | The growth areas contribution per hectare by date: 'DATE: $ per ha' (log-linear between rows). Empty: none. |
| `gst` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.09090909090909091 | Share of a new dwelling's price that is GST (a tenth of the price before it). |
| `land_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.253 | Elasticity of house prices to lot size: the marginal land's value ÷ the price (Kendall and Tulip, Melbourne 2016: $317 a m² at the mean lot, $201,000 of a $793,000 average). |
| `lot_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 90000 | Civil works and servicing per greenfield lot at the start's prices (with the cost index). ($) |
| `lots_per_ha` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Lots per gross hectare of greenfield land (for the growth areas contribution). (1/ha) |
| `margin_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.18 | The same, apartments (lenders and developers commonly look for 15–20%). |
| `margin_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.12 | Developer's margin on total cost, houses (judgement). |
| `margin_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | The same, medium density. |
| `medium_mix` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | A medium density dwelling's price as a mix of the house (this share) and unit prices (townhouses sell under both). |
| `months_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 51.8 | The same, apartments. (months) |
| `months_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 13.5 | Months from application to completion when `duration` isn't connected (or before it is known: it comes on a delayed edge), houses. Default: the Development pipeline's with its defaults. (months) |
| `months_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 29.6 | The same, medium density. (months) |
| `premium_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.1 | A new apartment's price ÷ the zone's median unit price (judgement: new sells above established). |
| `premium_greenfield` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.1 | A new house and land package's price ÷ the zone's median house price (judgement: new houses are larger than the stock's). |
| `premium_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | A new house's price ÷ the zone's median house price. |
| `premium_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | A new medium density dwelling's price ÷ its mix of medians. |
| `premium_owner` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | What owners need over the value of what stands to sell for redevelopment (judgement). |
| `premium_rebuild` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.3 | A new house on an established lot's price ÷ the zone's median house price, for knock-down rebuilds (judgement). |
| `price_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 800000 | Median house price when `price_house` isn't connected. ($) |
| `price_unit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 550000 | Median unit price when `price_unit` isn't connected. ($) |
| `site_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Spread of sites' residual ÷ needed within a zone (standard deviation of its log). |
| `start` |  | The date the run starts, if not the run's (Run settings). Empty: the run's. |
| `structure_value` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 268000 | An existing house's structure, at the start's prices, when `structure` isn't connected (Kendall and Tulip: $268,000 on average in Melbourne, 2016). ($) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `unit_ratio` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.65 | Unit ÷ house price where a zone has no unit price. |
| `windfall_from` | `2023-07-01` | Date windfall gains tax applies from to rezoning (`yield` rising); empty: never. |
| `yield_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Apartments per redevelopment site when `yield` isn't connected. |
| `yield_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Medium density dwellings per redevelopment site (a house lot) when `yield` isn't connected. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
