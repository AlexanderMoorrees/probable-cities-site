---
title: "Indicator"
description: "Records a summary of any field over time in every replication."
editUrl: false
---

`output/indicator`

Records a summary of any field over time in every replication.

## Inputs

| Port | Carries | |
|---|---|---|
| `value` | any, one or a list on \* | The field to summarise: one value per row, or a list (age bands, tenures), summarised over every value or at `element`. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `element` | -1 | For a list field: the element to summarise, counting from 0 (the third age band: 2); -1 summarises every value. |
| `every` | 1 year | Recording interval. |
| `stat` | `mean` | How to summarise the field's values. One of `sum`, `mean`, `min`, `max`, `count_eq`, `share_eq`. |
| `target` | 1 | Value counted by count\_eq and share\_eq. |
