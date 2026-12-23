---
title: "Infrastructure assets"
description: "A council's infrastructure by class and row: replacement cost in the IIMM's five condition grades, moving down them as a Markov chain so an asset reaches grade 5 (very poor) in its class's useful…"
editUrl: false
---

`infrastructure/assets`

A council's infrastructure by class and row: replacement cost in the IIMM's five condition grades, moving down them as a Markov chain so an asset reaches grade 5 (very poor) in its class's useful life on average; renewed from a budget (wired, or `funding` × depreciation), very poor first, then poor. Each class's dwell shares are its good, fair and poor shares (`classes`), so a network renewed at need holds them and renewal costs its depreciation. New dwellings add new assets in grade 1, greenfield ones their estates' networks (mostly gifted by developers), infill ones less. Writes the capital the council spends (renewal and the new assets it builds) from the public purse.

## How it works

By row (councils, zones or parcels) and class: replacement cost in five condition grades (the IIMM's, commonly reported as good 1–2, fair 3, poor 4–5), moving down them as a Markov chain month by month so an asset reaches grade 5 in its useful life on average; each class's dwell shares its good, fair and poor shares (`classes`: `name life good fair poor; …`), so a network renewed at need holds them. Renewal from a budget (`renewal_budget`, or `funding` × depreciation), very poor first, then poor. New dwellings (`dwellings`, with `greenfield_share`) bring assets in grade 1 by class (`greenfield_per_dwelling`, `infill_per_dwelling`), the gifted share built by developers (`gifted_shares`). Replacement costs follow `cost_index`. Writes replacement cost (total and by class), written-down value, depreciation, renewal and need, backlog, new and gifted assets, `council_capital`, poor shares and the renewal ratio; capital moves from the public purse.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Rows: councils, zones or parcels. |
| `global` | global layer | Run-wide values. |
| `dwellings` | f64 on zones | Dwellings (from development): those added since the last step bring new assets. |
| `greenfield_share` | f64 on zones | Share of the row's new dwellings built on greenfield land (the rest infill). |
| `value` | \[f64; 4\] on zones | Replacement cost of the start's assets by class, $. Unwired: the start's dwellings × `established_per_dwelling`. |
| `renewal_budget` | f64 on zones | Renewal budget, $ a year (from a council budget). Unwired: `funding` × depreciation. |
| `funding` | f64 on zones | Renewal budget ÷ depreciation when `renewal_budget` isn't wired. |
| `cost_index` | f64 on global | Construction costs relative to the start (a series), for replacement costs at each step's prices. |
| `flood_damage` | f64 on zones | Expected annual flood damage to the row's assets, $ a year at the step's prices (hazard/damage's `ead` on the assets' `value`, with a roads or infrastructure function): moved into grade 5 each year. |

## Outputs

| Port | Carries | |
|---|---|---|
| `value` | f64 on zones | Replacement cost of the row's assets, $ (at the step's prices). |
| `written_down` | f64 on zones | Written-down value: replacement cost less the life used, $. |
| `depreciation` | f64 on zones | Straight-line depreciation, $ a year. |
| `renewal` | f64 on zones | Renewal spent, $ a year over the step. |
| `renewal_need` | f64 on zones | Replacement cost reaching the end of its life (grade 5), $ a year over the step: what renewing at need would cost. |
| `backlog` | f64 on zones | Replacement cost in grade 5 (very poor) not yet renewed, $. |
| `new_assets` | f64 on zones | New assets from new dwellings, $ a year over the step. |
| `gifted` | f64 on zones | New assets built by developers and gifted to the council, $ a year over the step (contributions as assets). |
| `council_capital` | f64 on zones | Capital the council spent: renewal and the new assets it built itself, $ a year over the step. |
| `poor_share` | f64 on zones | Share of replacement cost in poor or very poor condition (grades 4–5). |
| `renewal_ratio` | f64 on zones | Renewal ÷ depreciation (the renewal gap ratio; below 1, renewal falls behind). |
| `flood_damaged` | f64 on zones | Replacement cost damaged by floods, $ a year over the step (expected, from `flood_damage`). |
| `value_by_class` | \[f64; 4\] on zones | Replacement cost by class, $. |
| `poor_by_class` | \[f64; 4\] on zones | Share in poor or very poor condition by class. |
| `value_total` | f64 on global | Replacement cost of the row's assets, $ (at the step's prices). All rows. |
| `written_down_total` | f64 on global | Written-down value: replacement cost less the life used, $. All rows. |
| `depreciation_total` | f64 on global | Straight-line depreciation, $ a year. All rows. |
| `renewal_total` | f64 on global | Renewal spent, $ a year over the step. All rows. |
| `renewal_need_total` | f64 on global | Replacement cost reaching the end of its life (grade 5), $ a year over the step: what renewing at need would cost. All rows. |
| `backlog_total` | f64 on global | Replacement cost in grade 5 (very poor) not yet renewed, $. All rows. |
| `new_assets_total` | f64 on global | New assets from new dwellings, $ a year over the step. All rows. |
| `gifted_total` | f64 on global | New assets built by developers and gifted to the council, $ a year over the step (contributions as assets). All rows. |
| `council_capital_total` | f64 on global | Capital the council spent: renewal and the new assets it built itself, $ a year over the step. All rows. |
| `poor_share_total` | f64 on global | Share of replacement cost in poor or very poor condition (grades 4–5). All rows, by replacement cost. |
| `renewal_ratio_total` | f64 on global | Renewal ÷ depreciation (the renewal gap ratio; below 1, renewal falls behind). All rows, by replacement cost. |
| `flood_damaged_total` | f64 on global | Replacement cost damaged by floods, $ a year over the step (expected, from `flood_damage`). All rows. |
| `public` | f64 on global | The public purse: money spent from it less money collected, in the graph's currency. |
| `capital` | f64 on global | Capital spent, in the graph's currency. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `classes` | see the app | Asset classes: `name life good fair poor; …`, with life in years and the shares of replacement cost in good, fair and poor condition (%) a network renewed at need holds (the start's too). |
| `established_per_dwelling` | `12400 5400 4800 4200` | Replacement cost of the start's assets a dwelling by class, $ (when `value` isn't wired). |
| `function` | `04 economic affairs` | What the money is for, by COFOG division (for public finance). One of `01 general public services`, `02 defence`, `03 public order and safety`, `04 economic affairs`, `05 environmental protection`, `06 housing and community amenities`, `07 health`, `08 recreation, culture and religion`, `09 education`, `10 social protection`. |
| `funding` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Renewal budget ÷ depreciation when neither `renewal_budget` nor `funding` is wired. |
| `gifted_shares` | `1 1 0 1` | Share of a greenfield dwelling's new assets in each class built by developers and gifted (the rest the council builds, from contributions). |
| `greenfield_per_dwelling` | `18100 10800 3100 5200` | New assets a greenfield dwelling brings, by class, $. |
| `greenfield_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Share of new dwellings on greenfield land when `greenfield_share` isn't wired. |
| `infill_per_dwelling` | `4525 2700 775 1300` | New assets an infill dwelling brings, by class, $ (upgrades to networks already there). |
| `repair_floods` | on | The council repairs flood damage as it happens (added to the renewal budget and spent as capital); off, it stays in the backlog until renewal reaches it. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
