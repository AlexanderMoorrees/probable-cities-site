---
title: "Compare"
description: "Compares two fields on the same layer, typically the same output of two simulations: b - a, b / a, or 1 where they differ."
editUrl: false
---

`view/compare`

Compares two fields on the same layer, typically the same output of two simulations: b - a, b / a, or 1 where they differ. Feed the result to a Map layer, and see summary numbers in the inspector.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The layer both fields are on (or connect just the fields). |
| `a` | any on layer | Reference values (e.g. existing conditions). |
| `b` | any on layer | Values to compare with a. |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | The comparison, row by row. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `op` | `difference` | difference: b - a; ratio: b / a; changed: 1 where a ≠ b, else 0. One of `difference`, `ratio`, `changed`. |
