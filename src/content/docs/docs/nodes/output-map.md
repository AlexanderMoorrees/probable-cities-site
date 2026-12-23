---
title: "Record map"
description: "Records a field row by row (every zone, parcel or cell) at a few times in every replication, so a batch gives each row its own distribution: medians, ranges and chances of exceeding a value, mapped."
editUrl: false
---

`output/map`

Records a field row by row (every zone, parcel or cell) at a few times in every replication, so a batch gives each row its own distribution: medians, ranges and chances of exceeding a value, mapped. Results are kept in memory, so record zones or a coarse grid rather than a fine one, at a few times. A layer whose rows change during the run (buildings built and demolished) is recorded onto a fixed layer connected to `onto`: each zone's count, total, mean, minimum or maximum.

## Inputs

| Port | Carries | |
|---|---|---|
| `value` | any on \* | The field to record. |
| `label` | any or category on \* | Names or codes for the rows (e.g. SA2 or US tract names), on the layer the map is recorded on (`onto` if connected), for tables and tooltips. Taken from the starting data. Unconnected: rows are numbered. |
| `onto` | layer | A fixed layer (zones or a grid) to record the values onto, combined by `how` over the rows in each of its rows. Needed for a layer whose rows change during the run. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `every` | 5 years | Recording interval, from the start; the end of the run is always recorded too. Set it to the run's length to record only the start and end. |
| `how` | `sum` | With `onto`: how the values of the rows in each of its rows combine (count: how many rows there are, whatever their values). One of `sum`, `mean`, `min`, `max`, `count`. |
