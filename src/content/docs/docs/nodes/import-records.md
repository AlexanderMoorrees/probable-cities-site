---
title: "Import records"
description: "Reads a table (CSV or spreadsheet) whose rows are things rather than areas (survey households, people, trips) as a layer of its own, one row per table row, without locations."
editUrl: false
---

`import/records`

Reads a table (CSV or spreadsheet) whose rows are things rather than areas (survey households, people, trips) as a layer of its own, one row per table row, without locations. Every chosen column becomes an output, the key column included: numbers, or categories for text; suppressed or blank cells are NaN (no category).

## Outputs

| Port | Carries | |
|---|---|---|
| `layer` | household layer | The records, one row each. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `columns` |  | Columns to read besides the key, in this order: names separated by commas, a trailing \* matching any ending, a name with commas in double quotes. Empty reads them all. |
| `header_row` | 0 | Row with the column names, counting from 1. 0 finds it. |
| `key_column` |  | Column identifying each row (an id). Empty uses the first column. |
| `path` |  | Table file: .csv, .tsv, .xlsx, .xls or .ods. Relative paths are relative to the graph file. |
| `role` | `household` | What the rows are. One of `household`, `person`, `firm`, `trip`, `project`, `facility`, `building`, `parcel`, `zone`. |
| `sheet` |  | Spreadsheet sheet to read. Empty reads the first. |
| `where` |  | Keep only some rows: `column = a, b` or `column != a, b` (a trailing \* matches any ending). Empty keeps all. |
