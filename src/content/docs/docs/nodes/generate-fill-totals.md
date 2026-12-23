---
title: "Fill suppressed parts"
description: "For tables whose small cells are suppressed but whose rows give a total (jobs by industry and block, say): what the known parts don't account for is shared among the missing ones, differently in each…"
editUrl: false
---

`generate/fill_totals`

For tables whose small cells are suppressed but whose rows give a total (jobs by industry and block, say): what the known parts don't account for is shared among the missing ones, differently in each of `draws` draws, around each part's share of the whole table, so every row adds up to its total. Each replication starts from one draw (replication r from draw r mod draws).

## How it works

For tables whose small cells are suppressed but whose rows give a total (CLUE's jobs by block and industry: cells of two or fewer businesses): what the total has beyond the known parts is shared among the missing ones in each draw, from a Dirichlet around each part's share of the whole table (`concentration` 1 per missing part), as whole numbers adding up. In CLUE 2021, 1,934 suppressed cells in 521 of 603 blocks hold 91,180 of the 465,300 jobs (19.6%).

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The layer the table is on. |
| `parts` | f64 on layer | The parts, NaN where suppressed (a list per row, e.g. jobs by industry). |
| `total` | f64 on layer | Each row's total. |

## Outputs

| Port | Carries | |
|---|---|---|
| `parts_filled` | f64 on layer | The parts with the suppressed ones filled (this replication's draw). |
| `parts_provenance` | u8 on layer | Per part: 1 filled, 0 known (or missing in a row without a total). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `concentration` | 1 | How closely the missing parts follow the table's shares, per missing part: large, close to the shares; small, anything from all in one part to evenly split. |
| `draws` | 20 | How many different fillings to make (1: one, the same in every replication). |
| `integer` | on | Whole numbers (counts such as jobs), still adding up to the total. |
| `width` | 1 | How many parts per row. |
