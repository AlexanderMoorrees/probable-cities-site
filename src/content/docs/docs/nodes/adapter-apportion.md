---
title: "Apportion by weight"
description: "Moves counts (jobs, people) from one set of polygons to another in proportion to a weight on a grid: each 'from' polygon's value is shared over the grid cells whose centres it holds by their weight…"
editUrl: false
---

`adapter/apportion`

Moves counts (jobs, people) from one set of polygons to another in proportion to a weight on a grid: each `from` polygon's value is shared over the grid cells whose centres it holds by their weight, and each `to` polygon sums its cells. A weight of 0 keeps counts off land where they can't be (rail yards, parks); without a weight, counts move by area at the grid's resolution. A `from` polygon with no cell centre in it, or no weight, gives its value by area, or all to the polygon holding its centre.

## How it works

Moves counts from one set of polygons to another in proportion to a weight on a grid (dasymetric mapping): each `from` polygon's value (one number, or a list of `width`) is shared over the grid cells whose centres it holds by their `weight`, and each `to` polygon sums its cells. Without a weight, counts move by area at the grid's resolution, as a connection would; with one, they stay off land where they can't be (a block's jobs off its rail yard). A `from` polygon with no cell centre in it gives everything to the `to` polygon holding its centre; one whose cells all weigh 0 shares by area. The share of a `from` polygon on cells outside every `to` polygon is left out (a block partly outside the study area keeps only its share inside), as is any part outside the grid's cover, so the grid should cover the `from` polygons too.

## Inputs

| Port | Carries | |
|---|---|---|
| `from` | layer | Polygons with the counts (filled from the connected field). |
| `value` | f64 on from | Counts per polygon (one number, or a list of `width` numbers). |
| `to` | layer | Polygons to move the counts onto. |
| `grid` | grid layer | Grid the weight is on, fine enough to resolve both sets of polygons. |
| `weight` | f64 on grid | Where the counts can be, per cell (unconnected: 1 everywhere, so by area). |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on to | Counts per polygon. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `width` | 1 | Numbers per polygon (e.g. 19 for jobs by industry). |
