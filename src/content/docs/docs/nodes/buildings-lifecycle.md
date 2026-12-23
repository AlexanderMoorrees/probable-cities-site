---
title: "Building lifecycle"
description: "Buildings age and wear: their condition falls with the years since they were built or last refitted, and owners ask for refits (the likelier the worse the condition) or, rarely and for older…"
editUrl: false
---

`buildings/lifecycle`

Buildings age and wear: their condition falls with the years since they were built or last refitted, and owners ask for refits (the likelier the worse the condition) or, rarely and for older buildings, a replacement like for like, which construction projects carry out. Heritage overlays make replacement rarer.

## How it works

Buildings wear: a building's condition is the Weibull survival of the years since it was built or last refitted (scale `refit_years`, 35 for dwellings from Australian studies of alterations' service lives, `refit_years_other` 15 for others, as fit-outs churn faster; `refit_shape` 2), and the chance its owner asks for a refit each month is the Weibull hazard. Where the last refit isn't known it's drawn from the steady state, so a stock of old buildings doesn't all ask at once. Rarely, old buildings are replaced instead (`replace_rate` 0.11% a year past `replace_age` 60, rising with age: Australia's dwelling demolitions are about 0.18% of the stock a year), less under heritage overlays (`heritage_factor` 0.1). Unknown construction years are `unknown_age` (60) old at the run's start (or the node's `start`). Outputs age and condition, refit and replace requests (for [`construction/projects`](../../nodes/construction-projects/)), and their counts.

## Inputs

| Port | Carries | |
|---|---|---|
| `buildings` | building layer | The buildings (their rows may change). |
| `global` | global layer | Run-wide values. |
| `built` | f64 on buildings | The year each was built (missing: `unknown_age` years before the start). |
| `refitted` | f64 on buildings | The year of its last refit (missing: none since it was built). |
| `dwelling` | f64 on buildings | 1 for a building of dwellings, 0 for others (from construction projects). |
| `heritage` | f64 on buildings | 1 under a heritage overlay (0 otherwise; between, a share). |
| `busy` | f64 on buildings | 1 while a project is under way on it (asks nothing then). |

## Outputs

| Port | Carries | |
|---|---|---|
| `age` | f64 on buildings | Years since it was built. |
| `condition` | f64 on buildings | 1 new or just refitted, falling towards 0. |
| `refit` | f64 on buildings | 1 where the owner asks for a refit this step. |
| `replace` | f64 on buildings | 1 where the owner asks for it to be replaced like for like this step. |
| `refits_asked` | f64 on global | Refits asked for this step. |
| `replacements_asked` | f64 on global | Replacements asked for this step. |
| `mean_condition` | f64 on global | Buildings' mean condition. |
| `mean_age` | f64 on global | Buildings' mean age, years. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `heritage_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Replacement under a heritage overlay, as a share of elsewhere. |
| `refit_shape` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Weibull shape of the years between refits (1: as likely at any age; higher: more regular). |
| `refit_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 35 | Dwellings: mean years between refits (alterations and additions as capital, 35 years; Mikhailitchenko 2016). (years) |
| `refit_years_other` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Other buildings: mean years between refits (fit-outs churn faster: about 8 years in Sydney's CBD offices, Forsythe 2017; non-dwelling buildings 35 years as capital). (years) |
| `replace_age` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | The age at which the replacement rate is `replace_rate`; it grows in proportion to age. (years) |
| `replace_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0011 | Share of buildings replaced like for like a year at `replace_age` (Australia's dwelling demolitions, 0.18% of the stock in 2024–25, times the 58% rebuilt one for one; ABS). (1/yr) |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for buildings' ages. Empty: the run's. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `unknown_age` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | Age assumed where the year built is missing. (years) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
