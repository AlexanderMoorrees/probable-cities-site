---
title: "Waste recovery"
description: "For each material of demolition and construction waste, the share recycled rather than landfilled: a logit on the cost per tonne of each (the landfill's gate fee, the landfill levy and the haul…"
editUrl: false
---

`waste/recovery`

For each material of demolition and construction waste, the share recycled rather than landfilled: a logit on the cost per tonne of each (the landfill's gate fee, the landfill levy and the haul, against the recycler's net fee and the haul), calibrated to recovery rates at a reference levy. The levy is a lever: connect a policy control to it.

## How it works

For each material, the share of construction and demolition waste recycled rather than landfilled: a logit on what each costs a contractor a tonne, landfill (`landfill_fee` $140 + the levy + `landfill_km` 22 × `haul_cost` $0.30) against recycling (`recycle_fee` by material, negative for metals, + `recycler_km` 15 × haul), calibrated so that at `reference_levy` the shares are Victoria's 2022–23 recovery rates (Recycling Victoria 2025: concrete 98%, brick 90%, wood 20%, steel, aluminium and copper 76%, glass 67%, plastics 16%) and moved by `sensitivity` (0.005 per $/t; judgement, since recovery stayed near 84% as the levy nearly doubled). The levy is `levy` ($125.90, 2022–23), or by financial year from `schedule` (financial years ending on the run's year end) from the run's start (or the node's `start`), or connected (a lever).

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `levy` | f64 on global | The landfill levy, $/t (unconnected: `levy`). |

## Outputs

| Port | Carries | |
|---|---|---|
| `recovery` | \[f64; 8\] on global | Share of each material recycled (concrete, brick, wood, steel, glass, plastics, aluminium, copper). |
| `recovery_cost_gap` | \[f64; 8\] on global | What landfilling a tonne of each costs more than recycling it, $/t. |
| `levy_now` | f64 on global | The levy, $/t. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `base_recovery` | `{"aluminum":0.76,"brick":0.9,"concrete":0.98,"copper":0.76,"glass":0.67,"plastics":0.16,"steel":0.76,"wood":0.2}` | Share of each material recycled at the reference levy. |
| `haul_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Cost of hauling a tonne a kilometre. ($/t/km) |
| `landfill_fee` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 140 | The landfill's gate fee, without the levy (Melbourne's landfills' posted prices for construction waste in 2026, less GST and the levy: about $112–171). ($/t) |
| `landfill_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 22 | Haul to landfill (inner Melbourne to Ravenhall: about 20–24 km). (km) |
| `levy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 125.9 | The landfill levy when `levy` isn't connected: metropolitan Melbourne's for municipal and industrial waste in 2022–23, when the base rates were observed (EPA Victoria; $169.79 in 2025–26, $177.19 in 2026–27). ($/t) |
| `recycle_fee` | `{"aluminum":-800,"brick":30,"concrete":30,"copper":-5000,"glass":60,"plastics":120,"steel":-150,"wood":60}` | Recyclers' net gate fee for each material (negative where they pay for it). ($/t) |
| `recycler_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Haul to a recycler (inner Melbourne to the western suburbs' recyclers: about 5–25 km). (km) |
| `reference_levy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 125.9 | The levy the base recovery rates were observed at (2022–23). ($/t) |
| `schedule` |  | The levy by financial year, when `levy` isn't connected: `year = $/t` for the financial year starting in that year (the run's financial year end), separated by ';' (e.g. `2013 = 53.20; 2014 = 58.50`). Each holds until the next; before the first, the first. Empty: `levy` throughout. |
| `sensitivity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.005 | How much the log odds of recycling rise per dollar a tonne that landfill costs more (judgement: Victoria's recovery of construction and demolition waste stayed near 84% from 2017–18 to 2022–23 as the levy nearly doubled, with concrete and brick already mostly recycled). (1/($/t)) |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for the levy's `schedule` by financial year. Empty: the run's. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
