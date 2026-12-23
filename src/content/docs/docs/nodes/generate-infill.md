---
title: "Fill gaps"
description: "Fills the missing values of the chosen columns from the rest of the data, differently in each of 'draws' draws: each replication starts from one (replication r from draw r mod draws), so the gaps…"
editUrl: false
---

`generate/infill`

Fills the missing values of the chosen columns from the rest of the data, differently in each of `draws` draws: each replication starts from one (replication r from draw r mod draws), so the gaps show in the spread of results. `chained` fills categories from similar rows, then numbers from a copula within each category of the first category column, keeping their correlations; `similar` takes all of a row's gaps from one of the most similar rows (by its known columns and distance); `copula` and `neighbours` (the nearest rows in space, with noise) as named. Each column comes out filled, with a `_provenance` column: 1 filled, 0 known (or a gap nothing could fill, still missing).

## How it works

Fills the gaps of the chosen columns, each draw differently, with a `<column>_provenance` column (0 known, 1 filled). Methods: **similar** (all of a row's gaps from one of its `donors` (10) most similar rows, by its known columns, helper columns and distance, the distance term bounded by d/(d + R) with R the median distance to the 20th neighbour, so a whole suburb hidden still borrows from rows like it); **copula** (a Gaussian copula per group, keeping the rank correlations, with each column's own distribution as the back-transform); **neighbours** (the nearest rows in space with noise); **chained** (categories from similar rows, then numbers from a copula within the first category column). Rules bound or round the results (`floors >= 1; integer floors; construction_year <= 2021`). Helper columns (`help_numbers`, `help_categories`) are known everywhere and only guide the choice: a building's parcel use and area, OpenStreetMap's levels.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The layer whose columns have gaps. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `categories` |  | Category columns to work on, by name, separated by commas: each becomes an input of that name. |
| `donors` | 10 | How many of the most similar (or nearest) rows each gap is drawn from. |
| `draws` | 20 | How many different fillings to make; replication r uses draw r mod draws (1: one filling, the same in every replication). |
| `group_by` |  | `copula`: a category column whose categories each get a copula of their own (those with at least 30 rows). `chained` uses the first category column if this is empty. |
| `help_categories` |  | Category columns that help to fill the others but aren't filled (a parcel's use, a planning zone), separated by commas: each becomes an input. `chained` fills numbers within the first of these. |
| `help_numbers` |  | Number columns that help to fill the others but aren't filled themselves (known everywhere, from other data: a parcel's area, a zone's density), separated by commas: each becomes an input. |
| `method` | `chained` | How gaps are filled. One of `chained`, `similar`, `copula`, `neighbours`. |
| `missing` |  | Number values that mean missing, separated by commas (e.g. 0 where a survey wrote 0 for unknown). |
| `noise` | 0.1 | `neighbours`: noise added to numbers, as a share of the neighbours' spread. |
| `numbers` |  | Number columns to work on, by name, separated by commas: each becomes an input of that name. |
| `rules` |  | Rules for filled values, separated by ';': `floors >= 1`, `year <= 2022`, `floors = 1 where use = Car park`, 'integer floors'. Known values are never changed. |
| `spatial_weight` | 0.5 | In finding similar rows, how much distance counts against the columns (0: columns only; 1: distance only). |
