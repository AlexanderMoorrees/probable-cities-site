---
title: "Regional economy (input–output)"
description: "A region's output, value added, wages and jobs by sector from the demand for them (Leontief's model): output meets final demand (households, government, investment, exports outside the region) and…"
editUrl: false
---

`economy/input_output`

A region's output, value added, wages and jobs by sector from the demand for them (Leontief's model): output meets final demand (households, government, investment, exports outside the region) and the sectors' purchases from one another, x = (I − A)⁻¹ f. The table is data: the built-in invented `sample`, a .ron file, or a national table's workbooks as the statistics office publishes them. Given the region's jobs by sector, the national coefficients are regionalised by Flegg's location quotient (FLQ), what they lose being bought from outside the region; the region's final demand is its shares of the nation's spending (households buying in the region as its industries do, by the FLQ), and the rest of its output is sold outside (exports). Final demand follows its growth rates, or indexes wired in (1 = the base year), by category and by sector, with shocks by category, sector and year (from the step whose middle is past the date); households' spending can follow their wages instead (type II). Output closes on demand with a lag, quarterly. Jobs are output over productivity, which grows by sector, or follows an index. Money is in the table's unit and prices.

## How it works

A region's output, value added, wages and jobs by sector from the demand for them: x = (I − A)⁻¹ f, with A a national table's technical coefficients (the built-in invented `sample`, or a `.ron` file), regionalised by Flegg's location quotient when the region's jobs by sector are wired in (δ 0.3 by default; Finland's regions 0.1–0.3, South Korea's 0.22–0.48). Final demand by category follows growth rates or indexes, with shocks by category, sector and year (`C 2028 -30%`; `investment F 2031 +20%`) and extra demand by sector; households' spending follows its index (type I) or the region's wages (type II). Output closes on demand with a lag (a quarter), stepping quarterly; a shock applies from the step whose middle is past its date. Jobs are output over productivity, growing by sector. Outputs include the purchases between sectors (for trade), local final demand, and type I and II output and employment multipliers.

The table can also be a statistics office's workbooks as published: an industry-by-industry flow table and its release's industry concordance, separated by `;` (the ABS's Table 5 or 8 and its concordance, aggregated to ANZSIC's nineteen divisions). Wired `national_jobs` set jobs per unit of output, so a region's base jobs are its own. A region's final demand is its shares of the nation's spending (`household_share`, `government_share`, `investment_share`; unwired, its shares of the nation's wages and value added), households buying in the region as an industry of its size would (by the FLQ, so their spending leaks out of a small region), and the rest of its output is sold outside it. `sector_index` scales each sector's final demand (the nation's output by sector, say) on top of the categories' indexes, and `productivity_index` sets output per job by sector. δ, the lag and the categories' growth can be uncertain and calibrated. Outputs also give inputs bought outside by sector and wages a job by sector (for wages by zone).



## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `regional_jobs` | \[f64; 21\] on global | The region's jobs by sector at the start, in the table's order (e.g. the Census's jobs by industry, at place of work); jobs in a sector the nation has none of are left out. Connected, every sector needs a number. Unconnected: the region is the table's whole economy. |
| `national_jobs` | \[f64; 21\] on global | The nation's jobs by sector at the start, for the location quotients and jobs per unit of output; connected, every sector needs a number. Unconnected: the table's (a workbook table has none, so connect them). |
| `household_share` | f64 on global | For a region (with `regional_jobs`): its share of the nation's household spending in the base year. Each sector's local final demand is the shares of the nation's (households buying in the region only as much as an industry of its average size would, by the FLQ), and what the region's output has beyond that is sold outside it. Unconnected: the region's share of the nation's wages. |
| `government_share` | f64 on global | For a region: its share of the nation's government spending in the base year (see `household_share`). Unconnected: its share of the nation's value added. |
| `investment_share` | f64 on global | For a region: its share of the nation's investment in the base year (see `household_share`). Unconnected: its share of the nation's value added. |
| `export_index` | \[f64; 21\] on global | Demand from outside the region for each sector's output, relative to the base year (1). Unconnected: `export_growth`. |
| `household_index` | f64 on global | Households' spending relative to the base year. Unconnected: `household_growth`. When households follow their wages, their spending moves with the wages instead (this index, households' shocks and `sector_index` don't apply to it). |
| `government_index` | f64 on global | Government spending relative to the base year. Unconnected: `government_growth`. |
| `investment_index` | f64 on global | Investment relative to the base year. Unconnected: `investment_growth`. |
| `sector_index` | \[f64; 21\] on global | Final demand for each sector's output, in every category (but households' spending when it follows their wages), relative to the base year (1), on top of the categories' indexes: the nation's output by sector, say, with the region's spending relative to the nation's as the categories' indexes. Unconnected: 1. |
| `productivity_index` | \[f64; 21\] on global | Output per job by sector relative to the base year (1): the nation's output by sector over its jobs, say. Unconnected: `productivity_growth`. |
| `extra_demand` | \[f64; 21\] on global | Final demand added to each sector's, a year (a project's spending, construction from the development models). |

## Outputs

| Port | Carries | |
|---|---|---|
| `output` | \[f64; 21\] on global | Output by sector now, a year. |
| `value_added` | \[f64; 21\] on global | Value added by sector now, a year. |
| `wages` | \[f64; 21\] on global | Compensation of employees by sector now, a year. |
| `jobs` | \[f64; 21\] on global | Jobs by sector now. |
| `exports` | \[f64; 21\] on global | Demand from outside the region for each sector's output now, a year (output follows demand with the lag). |
| `final_demand` | \[f64; 21\] on global | Final demand for each sector's output now, a year. |
| `local_demand` | \[f64; 21\] on global | Final demand from within the region for each sector's output now, a year (final demand less exports). |
| `imports_by_sector` | \[f64; 21\] on global | Inputs each sector buys from outside the region now, a year. |
| `wage_per_job` | \[f64; 21\] on global | Wages a job by sector now, a year (0 where a sector has no jobs): for wages by zone, from jobs by zone and sector. |
| `purchases` | \[f64; 441\] on global | Each sector's purchases of each sector's output in the region now, a year: row by selling sector, n × n (for trade between zones). |
| `output_multiplier` | \[f64; 21\] on global | Type I output multipliers: output in every sector a unit of final demand for this one's output calls for. |
| `type_ii_multiplier` | \[f64; 21\] on global | Type II output multipliers: with households spending their wages. |
| `employment_multiplier` | \[f64; 21\] on global | Type I employment multipliers: all the jobs a sector's own jobs bring, per job. |
| `gross_product` | f64 on global | Value added in all sectors now, a year (the region's gross product). |
| `total_output` | f64 on global | Output in all sectors now, a year. |
| `total_jobs` | f64 on global | Jobs in all sectors now. |
| `household_income` | f64 on global | Wages in all sectors now, a year. |
| `imports` | f64 on global | Inputs bought from outside the region now, a year. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `delta` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | δ in Flegg's location quotient: higher, more of each sector's inputs are bought outside the region. Estimates: 0.1–0.3 for Finland's regions, 0.22–0.48 for South Korea's; 0.3 ± 0.1 is the usual start. |
| `demand_shocks` |  | Lasting changes to final demand for a sector's output: '\[category\] sector year change' entries separated by ';', the category exports unless named (e.g. 'C 2028 -30%': manufacturing's exports 30% lower from 2028; 'investment F 2030 +20%': a construction boom). |
| `export_growth` | `0` | Exports' growth a year by sector when `export_index` isn't connected (one number for all, or one per sector). |
| `government_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Government spending's growth a year when `government_index` isn't connected. (1/yr) |
| `household_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Households' spending's growth a year when `household_index` isn't connected. (1/yr) |
| `households` | `spending` | Households' spending: a final demand that follows its index or growth (type I), or the wages the region's output pays (type II). One of `spending`, `wages`. |
| `investment_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Investment's growth a year when `investment_index` isn't connected. (1/yr) |
| `lag` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | Mean lag of output behind demand (0: none). (years) |
| `productivity_growth` | `0` | Output per job's growth a year by sector (one number for all, or one per sector). |
| `table` | `sample` | The national input–output table: the built-in `sample` (invented, ISIC sections), a .ron file, or an industry-by-industry flow table's workbook as the statistics office publishes it, with its release's industry concordance to aggregate it to divisions (separated by ';'). |
| `time_step` | 3 months | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
