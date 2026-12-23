---
title: "Combine"
description: "result = a (op) b, row by row."
editUrl: false
---

`transform/combine`

result = a (op) b, row by row. Leave b unconnected to use the constant `b`. `greater` and `less` give 1 where a > b (a \< b) and 0 elsewhere, for masks such as blocks larger than an area. Missing values (NaN) stay missing; division by zero gives NaN.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected fields. |
| `a` | f64 on layer | First operand. |
| `b` | f64 on layer | Second operand. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | a (op) b. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `b` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Constant used when input b is not connected. |
| `op` | `multiply` | Operation. One of `add`, `subtract`, `multiply`, `divide`, `min`, `max`, `power`, `greater`, `less`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
