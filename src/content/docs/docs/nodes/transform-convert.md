---
title: "Convert numbers"
description: "result = value × scale + offset, with missing values (NaN) replaced by 'fill', converted to the chosen number type."
editUrl: false
---

`transform/convert`

result = value × scale + offset, with missing values (NaN) replaced by `fill`, converted to the chosen number type. Integer outputs round and saturate.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected field. |
| `value` | any on layer | Numbers to convert. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | Converted values. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `fill` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Result for missing (NaN) inputs. |
| `offset` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Added after scaling. |
| `output_type` | `f64` | Number type of the result. One of `f64`, `f32`, `u32`, `i32`, `u8`. |
| `scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplier. |
| `set_start` | off | Write `start_value` at the run's start, before the first step, in place of the converted value: for a flow that is nothing until a step has run (dwellings built a year), so what reads it starts as given (an index at 1). |
| `start_value` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | The result at the start when `set_start` is on. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
