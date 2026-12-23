---
title: "Import table"
description: "Reads a table (CSV or spreadsheet) whose rows are areas, and puts its columns on a layer of those areas, matching a key column in the table to a key on the layer (a code, or a place name)."
editUrl: false
---

`import/table`

Reads a table (CSV or spreadsheet) whose rows are areas, and puts its columns on a layer of those areas, matching a key column in the table to a key on the layer (a code, or a place name). Every chosen column becomes an output on the layer; areas with no row, and suppressed cells ('..', `np`, '-'), are NaN.

## How it works

Puts a table's columns on a layer of the areas it describes, joining by code or place name. Parameters: `path` (CSV, TSV, xlsx, xls or ods; several separated by `;` are joined side by side), `key_column`, `match` (code or name), `columns` (names or prefixes like `Age_*`, in the order wanted; names with commas in double quotes), `vector` (all chosen columns as one list, in that order), `measure` (extensive for counts, intensive for rates and medians), `where` (keep only rows such as `Census year = 2021`, for a table with a row per area and year), `fill_from` (a total column: suppressed cells of the chosen columns get what the row's total has beyond its known cells, split in proportion to each column's sum over the table; the total should be of the chosen columns, or the others' counts go into the gaps), `sheet` and `header_row`. Outputs one port per column and `matched` (1 where the area found a row).

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The areas the table describes (e.g. SA2 or US tract boundaries). |
| `key` | any or category on layer | Each area's code or name, to find its row in the table (e.g. SA2\_CODE21, or a US tract's GEOID). |

## Outputs

| Port | Carries | |
|---|---|---|
| `matched` | u8 on layer | 1 where the area found a row in the table, 0 where it didn't. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `columns` |  | Columns to read, in this order: names separated by commas, a trailing \* matching any ending (e.g. `Tot_P_P, Age_*_P`), a name with commas in double quotes. Empty reads them all. |
| `fill_from` |  | A total column to fill suppressed cells from: in each row, what the total has beyond the known cells of the chosen columns is split over the missing ones in proportion to each column's sum over the table. Empty leaves them missing. |
| `header_row` | 0 | Row with the column names, counting from 1. 0 finds it: the first row about as full as the rows below it, so titles above the table are skipped. |
| `key_column` |  | Table column holding the codes or names. Empty uses the first column. |
| `match` | `code` | Compare keys as codes (exact; 201011001 = 201011001.0) or as place names (ignoring case, punctuation and a bracketed qualifier: 'Abbotsford (Vic.)' = `ABBOTSFORD`). One of `code`, `name`. |
| `measure` | `intensive` | What the numbers are, for moving them onto other layers: `extensive` for counts and totals (people, jobs, dwellings: summed), `intensive` for rates, medians and prices (averaged by area). One of `intensive`, `extensive`. |
| `path` |  | Table file: .csv, .tsv, .xlsx, .xls or .ods; or several separated by ';', joined side by side on their keys (a Census table in parts A and B). Relative paths are relative to the graph file. |
| `qualifiers` | `vic, nsw, qld, sa, wa, tas, nt, act, aust, ot` | Qualifiers dropped from the end of place names when matching by name, in brackets ('Abbotsford (Vic.)') or after a dash ('Hillside (Melton - Vic.)'), separated by commas: a region's states, provinces or counties as its tables write them. |
| `sheet` |  | Spreadsheet sheet to read. Empty reads the first. |
| `vector` |  | Put the chosen number columns into one output of this name: a list of numbers per area, in column order (for models that take groups, such as age bands or industries). Empty gives one output per column. |
| `where` |  | Keep only some rows: `column = a, b` or `column != a, b` (a trailing \* matches any ending), e.g. one year of a table with a row per area and year. Empty keeps all. |
