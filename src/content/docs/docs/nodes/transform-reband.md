---
title: "Reband ages"
description: "Values by one set of age bands as values by another, row by row: counts (people, households) split between the bands they overlap by the years they share, as if spread evenly within each band; rates…"
editUrl: false
---

`transform/reband`

Values by one set of age bands as values by another, row by row: counts (people, households) split between the bands they overlap by the years they share, as if spread evenly within each band; rates (deaths or households per person) as the mean over the years each new band covers of the rates it overlaps, or over the people there when `weights` is connected. An open last band counts as 10 years past the later of the two last lower edges, so 85+ falls within 75+. Counts outside the new bands (children, for bands from 15) are left out.

## How it works

A list by one set of age bands (`from`, lower edges, the last open; the Census's by default) as a list by another (`to`; tenure's by default), row by row: counts shared between the bands they overlap by the years they share (people spread evenly within a band), rates averaged over those years, or over the people there when `weights` (people by the `from` bands) is connected. An open band counts as 10 years past the later of the two last lower edges, so 85+ falls within 75+; counts outside the new bands (children, for bands from 15) are left out. The widths follow the bands.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected field. |
| `values` | \[f64; 11\] on layer | The values by the `from` bands. |
| `weights` | \[f64; 11\] on layer | With rates: the people by the `from` bands, to average by (unconnected, or where a band holds nobody: by years). |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | \[f64; 7\] on layer | The values by the `to` bands. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `from` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The input's bands by their lower edges, the last open (default: the Census's, 0–4, 5–14, 15–19, 20–24, 25–34, … 75–84, 85+). |
| `measure` | `counts` | Counts (shared out) or rates (averaged). One of `counts`, `rates`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `to` | `15, 25, 35, 45, 55, 65, 75` | The output's bands by their lower edges, the last open (default: tenure's, 15–24, … 65–74, 75+). |
