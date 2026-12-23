---
title: "Regional economy (export base)"
description: "The simple variant, for places without an input–output table: sectors whose share of the region's jobs is above the nation's (a location quotient above 1) export, and their jobs beyond the nation's…"
editUrl: false
---

`economy/export_base`

The simple variant, for places without an input–output table: sectors whose share of the region's jobs is above the nation's (a location quotient above 1) export, and their jobs beyond the nation's share are basic, driven by demand from outside; all jobs are a multiplier times the basic ones, the multiplier being the start's, and the rest (serving the region) follow. Sectors and the nation's jobs come from a table: the built-in invented `sample`, a .ron file, or a national table's workbooks (with `national_jobs` connected). Shocks apply from the step whose middle is past their date.

## How it works

For places without a table: basic jobs are those beyond the nation's share of a sector's jobs (location quotient above 1), driven by demand from outside; all jobs are the start's multiplier times the basic ones.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `jobs_at_start` | \[f64; 21\] on global | The region's jobs by sector at the start, in the table's order. |
| `national_jobs` | \[f64; 21\] on global | The nation's jobs by sector at the start. Unconnected: the table's. |
| `export_index` | \[f64; 21\] on global | Demand from outside the region for each sector, relative to the start (1). Unconnected: `export_growth`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `jobs` | \[f64; 21\] on global | Jobs by sector now. |
| `basic` | \[f64; 21\] on global | Basic jobs by sector now: those serving demand from outside. |
| `non_basic` | \[f64; 21\] on global | Jobs serving the region by sector now. |
| `multiplier` | f64 on global | All jobs per basic job (the start's). |
| `total_jobs` | f64 on global | Jobs in all sectors now. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `export_growth` | `0` | Demand from outside's growth a year by sector when `export_index` isn't connected (one number for all, or one per sector). |
| `export_shocks` |  | Lasting changes to a sector's demand from outside: 'sector year change' entries separated by ';' (e.g. 'C 2028 -30%'). |
| `table` | `sample` | The sectors and the nation's jobs: the built-in `sample` (invented, ISIC sections), a .ron file, or a flow table's workbook and its concordance (it has no jobs, so connect `national_jobs`). |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
