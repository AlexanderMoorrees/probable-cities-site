---
title: "Migration (regional)"
description: "People moving to and from the region: arrivals and departures, shares of its people a year, rise and fall with its job prospects (labour market tightness), real wages and housing costs relative to…"
editUrl: false
---

`migration/regional`

People moving to and from the region: arrivals and departures, shares of its people a year, rise and fall with its job prospects (labour market tightness), real wages and housing costs relative to elsewhere and to the start; overseas migration a series or a constant, or answering them too. Net migration, a flow per step, feeds the population models.

## How it works

Arrivals from and departures to the rest of the country, shares of the region's people a year (`arrival_rate`, `departure_rate`, 2% each), scaled by e^pull and e^−pull. The pull is the change since the start, relative to outside, in the logs of tightness (× 0.4), real wages (× 0.5), housing costs (× −0.3) and, optionally, the unemployment rate, with a mean `lag`; outside's values unwired stay as they were, and a value that stops being known holds its last. Overseas migration is a series (`overseas`, people a year) or a constant, or answers the pull (`overseas_responds`); `overseas_rate` (people a year) feeds the housing market's recent arrivals renting. Net migration (a flow per step) goes to the population models; without a population wired in, the model counts the region's people itself, from `initial_population`, with `natural_increase` (people a year, a series) or `natural_growth`. `internal_net_year` is the last four quarters' net internal migration.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `tightness` | f64 on global | Vacancies per unemployed person in the region (the labour market's tightness). |
| `outside_tightness` | f64 on global | The same elsewhere (the rest of the country). Unconnected: unchanged. |
| `real_wage` | f64 on global | Real wages in the region (an index or a level; the labour market's real wage index). |
| `outside_real_wage` | f64 on global | Real wages elsewhere. Unconnected: unchanged. |
| `housing_cost` | f64 on global | Housing costs in the region: rents (the housing market's), or prices, as an index or a level. |
| `outside_housing_cost` | f64 on global | Housing costs elsewhere. Unconnected: unchanged. |
| `unemployment_rate` | f64 on global | The region's unemployment rate (for `unemployment_elasticity`). |
| `outside_unemployment` | f64 on global | The unemployment rate elsewhere. Unconnected: unchanged. |
| `population` | f64 on global | People in the region now (the population model's; delayed). Unconnected: the model's own count, from `initial_population`. |
| `initial_population` | f64 on global | People in the region at the start, for the model's own count and for the start's expected flows while a connected population isn't known yet (e.g. the Census's, summed over zones). |
| `overseas` | f64 on global | Net overseas migration, people a year (a series). Unconnected: `overseas`. |
| `natural_increase` | f64 on global | Births less deaths, people a year (a series), for the model's own count. Unconnected: `natural_growth`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `net_migration` | f64 on global | People arriving in the step, net of those leaving: interstate (internal) and overseas. |
| `internal_net` | f64 on global | Arrivals from the rest of the country less departures to it, in the step. |
| `arrivals` | f64 on global | Arrivals from the rest of the country in the step. |
| `departures` | f64 on global | Departures to the rest of the country in the step. |
| `overseas_net` | f64 on global | Net overseas migration in the step. |
| `overseas_rate` | f64 on global | Net overseas migration at the step's pace, people a year: for the housing market's recent arrivals renting (its `migration`). |
| `internal_net_year` | f64 on global | Arrivals less departures over the last four quarters (or the steps since the start, if fewer): the year's net internal migration. |
| `pull` | f64 on global | The region's pull relative to the start (0): arrivals are e^pull and departures e^−pull times their starting rates. |
| `population` | f64 on global | People in the region after the step: the connected population plus the step's net migration, or the model's own count. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `arrival_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Arrivals from the rest of the country a year, as a share of the region's people, at the start. (1/yr) |
| `departure_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Departures to the rest of the country a year, as a share of the region's people, at the start. (1/yr) |
| `housing_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Arrivals' fall per unit rise in log housing costs relative to outside (departures rise as much). |
| `initial_population` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000000 | People in the region at the start when `initial_population` isn't connected. (people) |
| `lag` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Mean lag of the flows behind conditions (0: none). (years) |
| `natural_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Births less deaths a year as a share of the people, for the model's own count when `natural_increase` isn't connected. (1/yr) |
| `overseas` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Net overseas migration a year when `overseas` isn't connected. (people/yr) |
| `overseas_responds` | off | Whether overseas migration answers the region's pull as arrivals do (where it isn't set by policy). |
| `prospects_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Arrivals' elasticity to tightness relative to outside (departures': its negative). |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `unemployment_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Arrivals' fall per unit rise in the log of the unemployment rate relative to outside (departures rise as much); 0 leaves job prospects to tightness. |
| `wage_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Arrivals' elasticity to real wages relative to outside (departures': its negative). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
