---
title: "Residential sorting (Schelling)"
description: "Households by income group move each year into the zones' free places, preferring zones where their own group is well represented (and avoiding being a small minority), rents are affordable for them…"
editUrl: false
---

`sorting/schelling`

Households by income group move each year into the zones' free places, preferring zones where their own group is well represented (and avoiding being a small minority), rents are affordable for them and accessibility is high.

## How it works

Households by income group (three by default, with typical weekly incomes $800, $1,900 and $3,800, the middles of Greater Melbourne's thirds). Each year `turnover` (12%) move, and the movers (scaled to the region's change in households) fill each zone's free places. A group's preference for a zone rises with its own share there (`same_weight`), falls steeply below the Schelling `tolerance` (25%), falls with rent as a share of the group's income (`rent_weight`) and rises with accessibility. Movers and places are matched by a doubly constrained logit (balanced so every group's movers and every zone's places add up). Outputs: households by group, low- and high-income shares, the dissimilarity of the lowest and highest groups, and `attractiveness` (mean 1) for population's movers.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `initial_households` | \[f64; 3\] on zones | Households per group at the start, lowest income first (e.g. Census G33 by income band). Unconnected: `households` × group\_shares. |
| `households` | f64 on zones | Households in each zone now (from population; delayed). Unconnected: each zone keeps its starting total. |
| `rent` | f64 on zones | Weekly rent now, $ (from prices; delayed). |
| `accessibility` | f64 on zones | Accessibility now (from accessibility; delayed). |

## Outputs

| Port | Carries | |
|---|---|---|
| `by_group` | \[f64; 3\] on zones | Households per group now. |
| `low_share` | f64 on zones | Share of households in the lowest income group. |
| `high_share` | f64 on zones | Share of households in the highest income group. |
| `attractiveness` | f64 on zones | How much households want to live in the zone (mean 1), for population movers. |
| `dissimilarity` | f64 on global | Dissimilarity of the lowest and highest groups (0 evenly mixed, 1 fully apart). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `access_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Pull of accessibility (per unit of log accessibility). |
| `group_income` | `800, 1900, 3800` | Each group's typical weekly household income, $, lowest first (one number for all, or one per group). Defaults: the middles of Greater Melbourne's thirds, 2021 Census. |
| `group_shares` | `0.333` | Each group's share of households, when `initial_households` isn't connected. |
| `groups` | 3 | Number of income groups. |
| `rent` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 450 | Weekly rent when `rent` isn't connected. ($/wk) |
| `rent_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | Push of rent as a share of the group's income. |
| `same_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Pull of the group's own share of a zone. |
| `schelling_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Push of being below the tolerance. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `tolerance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | Share of its own group below which a household is uncomfortable (Schelling). |
| `turnover` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.12 | Share of households moving each year. (1/yr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
