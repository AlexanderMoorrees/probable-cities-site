---
title: "Import ABS TableBuilder table"
description: "Australian (ABS) Census tables: reads a table made in the ABS's TableBuilder and downloaded as CSV, as it comes (column variables in header rows, wafers as blocks), and puts counts from it, or shares…"
editUrl: false
---

`import/abs_tablebuilder`

Australian (ABS) Census tables: reads a table made in the ABS's TableBuilder and downloaded as CSV, as it comes (column variables in header rows, wafers as blocks), and puts counts from it, or shares of them, on a layer of areas: the cells meeting `values`, summed by the groups of `by`, and divided by `per`'s wider cells for a share. Areas of an earlier geography (2011's SA2s) move onto the layer's through ABS correspondences. Keys are matched as codes or as place names, whichever matches more.

## How it works

A table made in the ABS's TableBuilder, downloaded as CSV, as it comes: a header row for each column variable, the areas down the side, and a block for each wafer. `values` chooses the cells (conditions separated by `;`, each a variable's code or label with `=` or `!=` and categories separated by commas, a trailing `*` for any ending: `RPIP = Reference person in primary family, Reference person in non-family household; TEND != Not stated`); `by` makes the output's elements (variables alone, one element per category, or with groups of categories separated by `|`: `AGE5P = 15-19 years, 20-24 years | 25-29 years, 30-34 years`; `(none)` an empty group, `(other)` the categories counted in no other group: `BEDD = 3 bedrooms | 4 bedrooms | (other)`); `per` divides by the same cells with these variables' conditions changed, for a share (`RPIP` for reference persons per person: headship). `correspondence` takes ABS correspondence files (CSV or workbook, in order) to move an earlier geography's areas onto the layer's by their ratios. Keys match as codes or names, whichever matches more, names exactly before loosely. Totals are left out; TableBuilder's perturbation makes many small cells add up short of them, so shares are the safer use of a large table.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The areas (e.g. SA2 boundaries). |
| `key` | any or category on layer | Each area's code or name (e.g. SA2\_CODE21 or SA2\_NAME21). |

## Outputs

| Port | Carries | |
|---|---|---|
| `matched` | u8 on layer | 1 where the area found rows in the table, 0 where it didn't. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `by` |  | The output's elements: variables separated by ';', each alone (one element per category) or with '=' and groups of categories separated by '\|' (one element per group), e.g. `AGE5P = 15-19 years, 20-24 years \| 25-29 years, 30-34 years`; '(none)' is a group of no categories (0), '(other)' the categories counted that are in no other group (e.g. `BEDD = 3 bedrooms \| 4 bedrooms \| (other)`, with `values` leaving out those not stated). Several variables give every combination, the first slowest. Empty: one number. |
| `correspondence` |  | ABS correspondence files (CSV or workbook, such as CG\_SA2\_2011\_SA2\_2016.xls), separated by ';' and applied in order, when the table's areas are an earlier geography than the layer's: counts move from each area to the next geography's in the shares the file gives (before any share is taken). Empty: the table's areas are the layer's. |
| `crosswalk_columns` |  | The correspondences' columns: 'from code, to code, share' by their headers, and optionally ', from name, to name'; any table of pieces and shares will do. Empty: found by their names (the first two with CODE, the first starting RATIO), as the statistics office's are. |
| `path` |  | The TableBuilder CSV. Relative paths are relative to the graph file. |
| `per` |  | Divide by wider cells, for a share or rate: the same cells with these variables' conditions changed, separated by ';': a variable alone counts all its categories (and isn't split by its groups), or give it new conditions (`TEND != Not stated, Not applicable`). E.g. `RPIP` for the share of people who head a household. Empty gives counts. |
| `values` |  | Which cells to count: conditions separated by ';', each a variable (its code, such as RPIP, or its label) with '=' or `!=` and categories separated by commas (a trailing \* matches any ending), e.g. 'RPIP = Reference person in primary family, Reference person in non-family household; TEND != Not stated, Not applicable'. Variables not named count every category. Empty counts every cell. |
