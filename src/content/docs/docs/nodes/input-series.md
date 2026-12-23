---
title: "Time series"
description: "A dated series from a file (an RBA or ABS spreadsheet, a CSV such as FRED's or Eurostat's) as a run-wide value every step: the mean over the step, or its value at the step's end or start."
editUrl: false
---

`input/series`

A dated series from a file (an RBA or ABS spreadsheet, a CSV such as FRED's or Eurostat's) as a run-wide value every step: the mean over the step, or its value at the step's end or start. Beyond the data it holds the last value, or continues with an uncertain path towards a long-run level or growth rate, so the same graph backcasts and projects.

## How it works

One dated series from a file as a run-wide value every step: `value`, `index` (÷ its value over the step before the start), `growth` a year over the step (a price index's growth is inflation) and `observed`. `start` dates the run's time 0 (empty: the run's start); a step reads the mean over the step (or the value at its end or start), with step or linear interpolation, `scale` (0.01 for percentages) and `lag`. Values are a period's as published (`dates = period`): the ABS's March quarter, dated 1 March, covers January to March; the RBA's month, dated its last day, that month; stepped, a value holds over its period, linear, it stands at its middle. `dates = end` for levels at the end of their month (a population at 30 June), `exact` for dates as written. RBA and ABS files are read as published: `column` names a series by its id (`FIRMMCRTD`, `A2325811C`) or a unique part of its title (parts joined by `&` must all appear; `exclude` leaves labels out), and `combine` sums or averages all it matches; `layout = dates across` and `measure` read tables like the Rental Report's. Dates are read by `date_order` (`auto`, `day first`, `month first`): automatic order follows a field over 12 in the column, and a column whose dates could be either is refused; `year_pairs` says whether `2011-12` is a financial year (ending on the run's financial year end) or a month, and `auto` refuses a column where it could be either. Graphs saved before keep reading day first. Beyond the data, or beyond `data_until` to test on data held out: hold, or an AR(1) of the level or its growth rate towards `long_run` (`persistence` a year, `volatility` the standard deviation of a year's surprises at any step), different in each replication; a seasonal level continues from its last year's mean (`continue_from = year`). **Held**: with `held` 1 the series follows a held path from `hold_from` (the run's start by default): its level over the `hold_window` before (`hold_as = level`: a rate), growing at its growth over that window (`growth`: a population continuing its trend), or moving with another series connected to `hold_with` (`with`: wages held in real terms by the CPI's index); between 0 and 1, a weighted mean of held and observed. `held` can be set per replication, so a drivers-held design varies it.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `hold_with` | f64 on global | For `hold_as` with: what the held path moves with (another series' value or index, e.g. a price index, to hold this one in real terms). |

## Outputs

| Port | Carries | |
|---|---|---|
| `value` | f64 on global | The series' value this step (× scale). |
| `index` | f64 on global | The value ÷ its value at the start of the run. |
| `growth` | f64 on global | Growth a year over the step (the change in its log ÷ the step in years): with a price index, inflation. |
| `observed` | f64 on global | 1 while the step lies within the data, 0 beyond it. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `beyond` | `hold` | After the data: hold the last value; level: the value reverts towards `long_run` with persistence and volatility (an AR(1)); growth: its growth rate does, from its growth over the data's last year. One of `hold`, `level`, `growth`. |
| `column` |  | The series: a label only it has (a series id such as the RBA's FIRMMCRT, the ABS's A2325846C or FRED's UNRATE, or its title or a unique part of it); parts joined by & must all match (Eastern Metro & Group Total). Empty: the first. |
| `combine` | `one` | one: `column` must name a single series; sum or mean: every series it matches, at the dates they all have. One of `one`, `sum`, `mean`. |
| `continue_from` | `last` | Where a level continues from: the last value, or the mean of the data's last year (for a seasonal series, such as the ABS's original quarterly migration or unadjusted US employment, FRED's PAYNSA). One of `last`, `year`. |
| `data_until` |  | Use no data after this date, YYYY-MM-DD (empty: all of it): beyond it the series continues as set below, as if what followed hadn't been seen (to test projections on data held out). |
| `date_order` | `auto` | How dates written as numbers are ordered (01/03/2011). auto: from the file, where a first number over 12 means day first and a second over 12 month first; a file where nothing decides it is refused until this is set. Years first (2011-03-01) are always read as such. One of `auto`, `day first`, `month first`. |
| `dates` | `period` | What a date marks. period: the value is the average or total of the month, quarter or year ending with the date's month (the ABS's March quarter, dated 1 March; the RBA's month, dated its last day; FRED dates a quarter or a year by its first month, so move those dates on two or eleven months first); end: the value stands at the end of the date's month (a population at 30 June); exact: at the date as written. Daily and weekly data are read as written. One of `period`, `end`, `exact`. |
| `exclude` |  | Leave out series with any of these in a label, separated by \| (with combine: the ABS's ages 0–14 from a total of persons by age). |
| `held` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | How far the series is held: 0, as observed; 1, on its held path from `hold_from`; between, a weighted mean of the two. For attribution, a driver group's level (held, observed). Can be set per replication. |
| `hold_as` | `level` | The held path. level: the mean over the `hold_window` before `hold_from`, held (a rate, a flow); growth: from the value then, growing at its growth over the `hold_window` before (a population continuing its trend); with: the value then, moving with `hold_with` (wages held in real terms by a price index). One of `level`, `growth`, `with`. |
| `hold_from` |  | When the held path begins, YYYY-MM-DD (empty: the run's start). Before it the series is as observed. |
| `hold_window` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | The years before `hold_from` whose mean level, or growth, the held path keeps (1: a year, smoothing seasonal quarters; 0.25: the last quarter's). (yr) |
| `interpolate` | `step` | Between values: step (each holds over its period, or until the next date) or linear (between the middles of periods, or between dates). One of `step`, `linear`. |
| `lag` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Read the series this many years earlier. (yr) |
| `layout` | `dates down` | dates down: a date column and a column per series (RBA, ABS, FRED); dates across: a row of dates and a row per series (the Rental Report's tables). One of `dates down`, `dates across`. |
| `long_run` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | What the continuation reverts to: a level (beyond = level, in the series' units after scale) or a growth rate a year (beyond = growth). Can be uncertain. |
| `measure` |  | Only dates labelled with this (the Rental Report gives each quarter a Count and a Median: Median). |
| `path` |  | The file: CSV or a spreadsheet (relative paths are relative to the graph's folder). Empty: no file, the series is `value` and its continuation. |
| `persistence` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Share of a gap from the long run left after a year (0: back at once; near 1: a random walk). (per yr) |
| `read` | `mean` | What each step reads: the mean over the step, or the value at its end or start. One of `mean`, `end`, `start`. |
| `scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiply the values (0.01 turns percentages into fractions). |
| `sheet` |  | Sheet of a workbook (empty: every sheet that holds dated values, pooled; an ABS workbook's are Data1, Data2, …). |
| `start` |  | The date the run starts (time 0), YYYY-MM-DD, YYYY-MM, YYYY or a decimal year, if not the run's (Run settings). Empty: the run's. |
| `start_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | With no file and beyond = growth, the growth rate a year where the continuation starts (it then reverts towards `long_run`), and the growth a hold as growth keeps. Can be uncertain. (1/yr) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `value` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | With no file, the series' value (after scale), where a continuation starts. |
| `volatility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Standard deviation of a year's surprises in the continuation (in the level's units, or of the growth rate). |
| `year_pairs` | `auto` | How 2011-12 and 2011/12 read: the financial year 2011–12 or the month. auto: financial years where every such date runs from one year to the next and some end past 12 (2012-13), months where some don't (2011-03); refused where every one could be either. Financial years are dated at the run's financial year end (Run settings). One of `auto`, `financial years`, `months`. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
