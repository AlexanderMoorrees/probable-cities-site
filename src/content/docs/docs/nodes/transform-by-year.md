---
title: "Value by date"
description: "Reads a list of values by date, row by row, at the run's date: an element for each date in 'dates' (such as yearly medians imported as a list of columns, 2015 to 2025), linear between them or each…"
editUrl: false
---

`transform/by_year`

Reads a list of values by date, row by row, at the run's date: an element for each date in `dates` (such as yearly medians imported as a list of columns, 2015 to 2025), linear between them or each held until the next, held before the first and after the last. A missing value (NaN) is left out of its row.

## How it works

A list of values by date on any layer (yearly medians read as columns, say) read at the run's date: linear between dates or stepped, held before the first and after the last. The list's length is the number of dates, so `dates` sets the input's width.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected field. |
| `values` | f64 on layer | The values: a list per row, an element for each date. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | The value now. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `dates` | `2000-07-01` | The date of each element, separated by commas, each a day (2015-07-01), a month (2015-07), a year (2015: 1 January) or a decimal year; a calendar year's median is best dated at its middle (2015-07-01). A list, so typed rather than picked. |
| `interpolate` | `linear` | Between dates: linear, or each value held until the next date. One of `linear`, `step`. |
| `start` |  | The date the run starts, if not the run's (Run settings). Empty: the run's. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
