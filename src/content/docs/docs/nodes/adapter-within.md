---
title: "Inside polygons"
description: "1 for each row of a layer (cell centre or feature centroid) inside a polygon whose category matches 'codes', else 0."
editUrl: false
---

`adapter/within`

1 for each row of a layer (cell centre or feature centroid) inside a polygon whose category matches `codes`, else 0. Without codes (or with nothing connected to `code`), any polygon counts. For example parcels under a heritage overlay: codes `HO*`. Rows added during a run (buildings built) are marked when they appear.

## Inputs

| Port | Carries | |
|---|---|---|
| `from` | layer | Polygon layer (filled from the connected field). |
| `code` | category on from | Polygon categories to match (optional). |
| `to` | layer | Layer to mark. |

## Outputs

| Port | Carries | |
|---|---|---|
| `inside` | u8 on to | 1 inside a matching polygon, else 0. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `codes` |  | Comma-separated codes; a trailing \* matches any ending (HO\*). Empty: any polygon. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
