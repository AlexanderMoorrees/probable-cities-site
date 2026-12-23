---
title: "Recode categories"
description: "Turns text categories into numbers using a table of label -> value."
editUrl: false
---

`transform/recode`

Turns text categories into numbers using a table of label -> value. Unlisted and missing labels get the default.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected field. |
| `value` | category on layer | Categories to recode. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | Recoded values. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `default` | 0 | Value for labels not in the table, and for missing values. |
| `mapping` |  | Value for each category label. |
| `output_type` | `f64` | Number type of the result. One of `f64`, `f32`, `u32`, `i32`, `u8`. |
| `read_numbers` | off | Labels that are numbers ("3", "12.5") take their own value unless the table lists them: for numbers kept as text, such as OpenStreetMap's building:levels. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
