---
title: "Construction capacity"
description: "How stretched the region's builders are: the work the dwellings under construction ask for against capacity (from construction employment, or adjusting to the workload)."
editUrl: false
---

`construction/capacity`

How stretched the region's builders are: the work the dwellings under construction ask for against capacity (from construction employment, or adjusting to the workload). Builds take longer as utilisation rises, costs grow faster, and builders fail when costs outrun their fixed-price contracts. In quarters.

## How it works

Builders as a whole, quarterly: the workload (dwellings under construction × each type's cost ÷ its normal build time, plus other construction competing for trades), capacity (following construction employment when connected, else adjusting to the workload with a half-life), utilisation, the stretch of build times above full capacity, construction costs (observed output prices when connected, else a trend plus utilisation, materials and other work) with real and nominal indexes, contractors' overruns on fixed-price contracts and the failure rate and insolvencies they bring.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `under_construction` | \[f64; 3\] on global | Dwellings under construction by type, low, medium and high density (from the Development pipeline; delayed). Unconnected: the workload holds at the start's. |
| `commenced` | \[f64; 3\] on global | Dwellings commenced this step by type (from the Development pipeline; delayed): signed at today's costs. |
| `employment` | f64 on global | Construction employment (persons or an index; a Time series of the Labour Force's construction employment). Unconnected: capacity adjusts to the workload. |
| `other_work` | f64 on global | Other construction competing for trades (an index, e.g. non-residential and engineering work done). Unconnected: none. |
| `inflation` | f64 on global | CPI inflation a year (a Time series' growth). |
| `materials` | f64 on global | Building materials' prices (a nominal index; a Time series of the ABS's input prices to house construction, or the US producer price index for construction inputs). Unconnected: no term. |
| `observed_cost` | f64 on global | Observed construction costs (a nominal index; a Time series of the ABS's house construction output prices, or the US Census Bureau's construction price index): connected, costs follow it instead of the model's growth. |

## Outputs

| Port | Carries | |
|---|---|---|
| `utilisation` | f64 on global | Workload ÷ capacity. |
| `stretch` | f64 on global | Build times' factor from utilisation (1: the normal pace). |
| `cost_index` | f64 on global | Construction cost index, nominal (1 at the start). |
| `real_cost_index` | f64 on global | Construction cost index ÷ the CPI's (1 at the start). |
| `cost_growth` | f64 on global | Nominal cost growth a year over the step. |
| `overrun` | f64 on global | Costs now ÷ the average cost signed for the dwellings under construction − 1. |
| `failure_rate` | f64 on global | Share of dwellings under construction whose builder fails, a year. |
| `insolvencies` | f64 on global | Builders entering administration, a year. |
| `capacity` | f64 on global | Capacity (1 at the start). |
| `workload` | f64 on global | Workload (1 at the start). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `adjust_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Half-life of capacity's adjustment to the workload when employment isn't connected (0: fixed). Judgement: hiring and training take a few years. (yr) |
| `build_months_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 18 | The same, high density (apartments: 23 months from approval in the median year, 23.6 on average, less about five). (months) |
| `build_months_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6.4 | Months from commencement to completion at the normal pace, low density (Victoria, 2010–11 to 2020–21: 8.5 months from approval to completion in the median year, 8.6 on average, less about two to commence; Master Builders Australia from ABS Building Activity). (months) |
| `build_months_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9.3 | The same, medium density (townhouses: 12.5 months from approval in the median year, 13.0 on average, less about three). (months) |
| `capacity_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Growth a year of capacity per worker (with employment) or of capacity itself (without). (1/yr) |
| `contract_margin` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Cost growth a builder's fixed-price contract absorbs before the builder is at risk (judgement: builders' margins are a few per cent). |
| `cost_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 400000 | Construction work in a high-density dwelling (apartments of four storeys or more). Default: within the average values approved in Victoria, 2019–20 to 2021–22 ($393,000–430,000; $629,000 in 2025–26). ($) |
| `cost_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 380000 | Construction work in a low-density dwelling (a detached house), at the start's prices. Default: within the average values of new houses approved in Victoria, 2019–20 to 2021–22 ($345,000–396,000; $531,000 in 2025–26; ABS Building Approvals by SA2). ($) |
| `cost_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 330000 | Construction work in a medium-density dwelling (townhouses, units, low-rise flats). Default: a little below the average values approved in Victoria, 2019–20 to 2021–22 ($343,000–373,000; $500,000 in 2025–26). ($) |
| `cost_trend` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Real cost growth a year at full utilisation. (1/yr) |
| `cost_utilisation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Extra real cost growth a year per unit of utilisation above 1 (judgement until calibrated: 10% over capacity adds 1.5% a year). (1/yr) |
| `failure_base` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.005 | Share of dwellings under construction whose builder fails a year, normally (judgement). (1/yr) |
| `failure_overrun` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Extra failures a year per unit of cost overrun beyond the margin (judgement until calibrated to insolvencies). (1/yr) |
| `inflation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.025 | CPI inflation a year when `inflation` isn't connected. (1/yr) |
| `insolvencies_base` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 450 | Construction businesses entering administration a year at the base failure rate and the start's capacity (Victoria, 2013–14 to 2020–21: 360–540 a year, ASIC Series 1A). (1/yr) |
| `materials_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Weight of materials' real growth in costs' real growth, when `materials` is connected (about half of a house's cost is materials). |
| `other_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Share of the trades other construction competes for, when `other_work` is connected. |
| `start_utilisation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Utilisation at the start (1: balanced). |
| `stretch_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Elasticity of build times to utilisation (1: completions capped at capacity; 0: no effect). |
| `stretch_max` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Longest build times as a multiple of normal. |
| `stretch_min` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Shortest build times as a share of normal, when builders have slack. |
| `time_step` | 3 months | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
