---
title: "Interpolate between dates"
description: "A value between dated observations, row by row: linear between a at 'at_a', b at 'at_b' and c at 'at_c' (years since the start of the run), and held before the first and after the last."
editUrl: false
---

`transform/interpolate`

A value between dated observations, row by row: linear between a at `at_a`, b at `at_b` and c at `at_c` (years since the start of the run), and held before the first and after the last. A missing observation (NaN, or an input left unconnected) is left out of its row. For example dwellings between the 2011, 2016 and 2021 Censuses; with `width`, lists such as dwellings by number of bedrooms, element by element.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected fields. |
| `a` | f64 on layer | The value at `at_a`. |
| `b` | f64 on layer | The value at `at_b` (unconnected: none). |
| `c` | f64 on layer | The value at `at_c` (unconnected: none). |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | The value now. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `at_a` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | When a was observed, in years since the start of the run (negative: before it). (yr) |
| `at_b` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | When b was observed. (yr) |
| `at_c` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | When c was observed. (yr) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `width` | 1 | Values per row: 1, or the length of a list (each element interpolated alike), e.g. 5 for an [`import/abs_tablebuilder`](../../nodes/import-abs-tablebuilder/) value by five groups. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
