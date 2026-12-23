---
title: "Stack"
description: "Fields side by side as a list per row: x1, x2, … become the list's elements in order (places by level from a column per level, dwellings by type)."
editUrl: false
---

`transform/stack`

Fields side by side as a list per row: x1, x2, … become the list's elements in order (places by level from a column per level, dwellings by type). An unconnected field's elements are missing (NaN).

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected fields. |
| `x1` | f64 on layer | Element 1. |
| `x2` | f64 on layer | Element 2. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | \[f64; 2\] on layer | The list. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `count` | 2 | How many fields (the list's length). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
