---
title: "Time series, as a list"
description: "Several dated series from one file (a statistics office's spreadsheet of output by industry, a CSV with a column per group) as one run-wide list, every step: each the mean over the step, or its value…"
editUrl: false
---

`input/series_list`

Several dated series from one file (a statistics office's spreadsheet of output by industry, a CSV with a column per group) as one run-wide list, every step: each the mean over the step, or its value at the step's end or start, as 'Time series' reads one. Beyond its data each holds its last value. For models that take a value per sector or group (an economy's demand by sector).

## How it works

Several dated series from one file as one run-wide list, in the order `columns` names them (`;`-separated, each picked as [`input/series`](../../nodes/input-series/) picks one): each step's mean or its value at the step's end or start, and each value over its value at the start. Beyond its data each holds its last value. For models taking a value per sector or group, such as an economy's output by industry.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |

## Outputs

| Port | Carries | |
|---|---|---|
| `values` | f64 on global | Each series' value this step (× scale), in the order `columns` names them. |
| `indexes` | f64 on global | Each value ÷ its value at the start of the run. |
| `observed` | f64 on global | 1 while the step lies within every series' data, 0 beyond. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `columns` |  | The series, separated by ';', each a label only it has (a series id, its title or a unique part of it; parts joined by & must all match), in the list's order. |
| `date_order` | `auto` | How dates written as numbers are ordered (as for 'Time series'). One of `auto`, `day first`, `month first`. |
| `dates` | `period` | What a date marks (as for 'Time series'): period, the period ending with the date's month; end, the end of the date's month; exact, the date as written. One of `period`, `end`, `exact`. |
| `exclude` |  | Leave out series with any of these in a label, separated by \|. |
| `interpolate` | `step` | Between values: step (each holds over its period, or until the next date) or linear (between the middles of periods, or between dates). One of `step`, `linear`. |
| `layout` | `dates down` | dates down: a date column and a column per series; dates across: a row of dates and a row per series. One of `dates down`, `dates across`. |
| `path` |  | The file: CSV or a spreadsheet (relative paths are relative to the graph's folder). |
| `read` | `mean` | What each step reads: the mean over the step, or the value at its end or start. One of `mean`, `end`, `start`. |
| `scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiply the values. |
| `sheet` |  | Sheet of a workbook (empty: every sheet that holds dated values, pooled). |
| `start` |  | The date the run starts (time 0), YYYY-MM-DD, YYYY-MM, YYYY or a decimal year, if not the run's. Empty: the run's. |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `year_pairs` | `auto` | How 2011-12 reads: the financial year or the month (as for 'Time series'). One of `auto`, `financial years`, `months`. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
