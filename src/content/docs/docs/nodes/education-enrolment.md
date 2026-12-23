---
title: "School enrolment"
description: "Students by zone and level, those at government schools, and the children wanting early learning places."
editUrl: false
---

`education/enrolment`

Students by zone and level, those at government schools, and the children wanting early learning places. By children: children by age band (from a population model or a Census) × the share enrolled at each age, ages spread evenly within their bands. By pupil yields: pupils per dwelling by years since completion, the method England's Department for Education publishes with its data, so a new estate's pupils rise and fall as it ages: existing dwellings at a mature yield, each year's new dwellings (completions, or the rise in dwellings) along the curve. By children and yields: the children given (a Census, held) plus the yields of dwellings completed since the start. Government shares by level, or by zone.

## How it works

Students by zone and level each year (`levels`: names and ages, as at the school year's start; neutral `primary = 6-11, secondary = 12-17`, Victoria's `primary = 5-11, secondary = 12-17`), those at government schools, and the children wanting early learning places. By `children` (people by age band, `bands`): each level's students are Σ over its ages of the share enrolled (`enrolment_rates`; neutral 0.95 at 16 and 0.9 at 17) × the band's children at that age, spread evenly within the band; early learning by `early_rates` (0.29 to age 2, 0.85 at 3–4: the OECD's averages). By pupil `yields`: existing dwellings × `mature_yields` and each step's new dwellings (`completions` by `dwelling_types`, or the rise in `dwellings`) × the yield at their years since completion (DfE's post-completion yields for England, 2022, years 0–13: primary rising from 0.27 to 0.39 at year 6 and falling to 0.31 by year 13, secondary from 0.14 to 0.29 at year 10), moving linearly to the mature yields over `maturity` years after the curve's end. By children and yields: the children given plus the yields of dwellings completed since the start; the children held (`children_ageing` = `held`: families replacing those who grow up) or aged forward a year a year, the youngest band refilled at the start's rate (`aged`). Government shares by level (`government_shares`) or zone (`government_share`).

With the region's students by level as a `control` (from a demographic model, or as observed in a backcast), each zone's are scaled so the region's add up to it: by default only the established stock's (the children given and the dwellings at the start; `control_scales` = `established`), since the families who move into new dwellings largely leave established areas, which children held or aged don't lose; everyone's alike with `all`. Where new dwellings' students alone exceed the control (or there is no established stock), they are scaled to it and the established stock has none.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones where children live (census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells). |
| `global` | global layer | Run-wide values. |
| `children` | \[f64; 11\] on zones | People by age band (`bands`): from a population model's ages, or a Census's (G01's 0–4 and 5–14, or G04's single years). Needed by the methods with children. |
| `dwellings` | f64 on zones | Dwellings now (from development, or a Census): the existing stock at the start (method `yields`), and, without `completions`, its rise each step as the dwellings completed. |
| `completions` | f64 on zones | Dwellings completed in the step, by type (`dwelling_types`). Unconnected: the rise in `dwellings`. |
| `government_share` | \[f64; 2\] on zones | Share of each level's students at government schools, by zone (from a Census's type of school attended). Missing: `government_shares`. |
| `control` | \[f64; 2\] on global | The region's students by level, from a demographic model or as observed: each zone's are scaled so the region's add up to them (new estates' families come partly from established areas, which children held or aged don't lose). Missing: unscaled. |

## Outputs

| Port | Carries | |
|---|---|---|
| `students` | \[f64; 2\] on zones | Students by level. |
| `government` | \[f64; 2\] on zones | Students by level at government schools. |
| `early_learning` | f64 on zones | Children wanting early learning and childcare places. |
| `new_dwellings` | f64 on zones | Dwellings completed since the start, counted for their yields. |
| `students_total` | \[f64; 2\] on global | Students by level, everywhere. |
| `government_total` | \[f64; 2\] on global | Government students by level, everywhere. |
| `early_total` | f64 on global | Children wanting early learning places, everywhere. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `bands` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The age bands of `children` by their lower edges, the last open (default: the Census's, 0–4, 5–14, 15–19, …; single years: 0, 1, 2, …). |
| `children_ageing` | `held` | With children and yields: the children given at the start held (families replacing those who grow up), or aged forward a year a year, the youngest band refilled at the start's rate (births as at the start), as when no family moves. One of `held`, `aged`. |
| `control_scales` | `established` | With a control: scale the established stock's students only (the children given and the dwellings at the start), so new dwellings' families come out of it, or everyone's alike. Where the new dwellings' alone exceed the control (or there is no established stock), they are scaled to it and the established stock has none. One of `established`, `all`. |
| `dwelling_types` | `dwellings = 1` | Types of dwelling in `completions`, with each type's yields relative to the curves: `type = factor` separated by commas (houses = 1.2, flats = 0.3, say). Sets the width of `completions`. |
| `early_rates` | `0-2 = 0.29, 3-4 = 0.85` | Share of children at each age wanting early learning and childcare places: `ages = share` (ages not given: none). |
| `enrolment_rates` | `16 = 0.95, 17 = 0.9` | Share of children enrolled at each age within the levels: `ages = share` separated by commas (ages not given: 1). |
| `government_shares` | `primary = 0.88, secondary = 0.83` | Share of each level's students at government schools: `level = share` (or one share for all), where `government_share` isn't connected. |
| `levels` | `primary = 6-11, secondary = 12-17` | Levels of schooling and their ages (inclusive, as at the school year's start): `name = from-to`, separated by commas. Sets the width of the outputs by level; schools take the same names. |
| `mature_yields` | `primary = 0.18, secondary = 0.14` | Pupils per dwelling of a settled stock, by level: the existing dwellings' yield (method `yields`), and what new dwellings' yields move to after their curve ends. A level not given holds its curve's last value. |
| `maturity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Years after a curve's last value over which yields move linearly to the mature ones (0: at once). (yr) |
| `method` | `children` | Where students come from: children by age × enrolment rates; children as given plus the yields of dwellings completed since the start; or pupil yields alone (existing dwellings at the mature yields, new ones by years since completion). One of `children`, `children_and_yields`, `yields`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `yields` | see the app | Pupils per completed dwelling by years after completion (0, 1, 2, …): `level = y0, y1, …`, levels separated by semicolons; `early` for early learning. A level without a curve gets none from dwellings. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
