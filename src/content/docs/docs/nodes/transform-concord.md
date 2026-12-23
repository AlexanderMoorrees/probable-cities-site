---
title: "Concord classes"
description: "Values by one classification as values by another, row by row: jobs by a national industry classification's divisions as jobs by ISIC section, land cover by one product's classes as another's."
editUrl: false
---

`transform/concord`

Values by one classification as values by another, row by row: jobs by a national industry classification's divisions as jobs by ISIC section, land cover by one product's classes as another's. Counts are shared out by the concordance's links (each source class's shares sum to one, so totals are kept); rates are averaged over the source classes flowing into each target, weighted by the links' shares, times `weights` where connected (the amounts the rates are per). Classifications and concordances are built in or .ron files.

## How it works

Values by one classification as values by another, row by row: counts shared out by the concordance's links (totals kept), rates averaged weighted by the links' shares (times `weights` where connected). Built in: ISIC Rev. 4 sections, ANZSIC 2006 divisions (with a concordance to ISIC), ESA WorldCover, the GPC's sectors, COFOG's divisions (`classifications/`); others as `.ron` files.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected field. |
| `values` | \[f64; 19\] on layer | The values by the `from` classification's classes, in its order. |
| `weights` | \[f64; 19\] on layer | With rates: the amounts by the `from` classes to average by (unconnected: the links' shares alone). |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | \[f64; 21\] on layer | The values by the `to` classification's classes, in its order. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `concordance` |  | A .ron file of links (from code, to code, share); empty: the built-in concordance between the two, if there is one. |
| `from` | `anzsic2006_divisions` | The input's classification: built in (isic4\_sections, anzsic2006\_divisions, worldcover, gpc\_sectors, cofog\_divisions) or a .ron file. |
| `measure` | `counts` | Counts (shared out, totals kept) or rates (averaged). One of `counts`, `rates`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `to` | `isic4_sections` | The output's classification, likewise. |
