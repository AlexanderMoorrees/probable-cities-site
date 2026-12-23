---
title: "Deconstruction or demolition"
description: "Each building's chance that its contractor deconstructs it, recovering its timber (or another material's kinds) for reuse, rather than demolishing it: a logit on what deconstruction gains (what a…"
editUrl: false
---

`reuse/deconstruction`

Each building's chance that its contractor deconstructs it, recovering its timber (or another material's kinds) for reuse, rather than demolishing it: a logit on what deconstruction gains (what a yard pays for what it recovers, and the disposal it saves) against what it costs more (labour, and the time the site waits), calibrated so buildings deconstruct at `base_share` as things are. Levers: a pre-demolition audit and a requirement (per building), the landfill levy, a grant from a budget a year, and a levy rebate per tonne recovered. Gives projects each building's chance and the share of each material recovered.

## How it works

Each building's chance that its contractor deconstructs it when it's cleared (or strips out what a refit replaces for reuse), for [`construction/projects`](../../nodes/construction-projects/) to draw: a logit on what deconstruction gains over demolition, `sensitivity` per $1,000, its constant calibrated at the start so buildings deconstruct at `base_share` (0.05) under the reference conditions (the 2026–27 levy of $177.19, no grant, rebate, audit or requirement). The gain: what a yard pays (`yard_pays`, 0.2 of each kind's reclaimed price, less the haul) for what deconstruction recovers beyond what demolition would, and its disposal saved (the landfill's $144 a tonne and the levy, or a recycler's $305, at the share `recovery` recycles), less the extra labour (`extra_cost`, $60/m²) and the site's longer wait (`deconstruction_factor` 1.6 times demolition's days, at `holding_cost` $20/m² a month). Levers: `audited` (without an audit contractors see `awareness`, of the salvage's worth; the disposal saved they know), `required` (the chance is 1), the levy, `grant` per site from `grant_budget` a financial year (the first year prorated; paid on projects' `deconstructions`, sites finished, connected a step late; once what's left won't pay another, it no longer counts) and `rebate` per tonne recovered. Gives each building's chance, whether it's required, and the share of each material deconstruction, demolition and a strip-out recover.

## Inputs

| Port | Carries | |
|---|---|---|
| `buildings` | building layer | The buildings. |
| `global` | global layer | Run-wide values. |
| `floor_area` | f64 on buildings | Floor area, m². |
| `use` | category on buildings | Its use (as `functions` names them). |
| `structure` | category on buildings | Its structure (C, M, S, T, or words such as timber). |
| `built` | f64 on buildings | The year it was built. |
| `materials` | \[f64; 8\] on buildings | Tonnes of each material it holds (construction projects' `materials`). |
| `audited` | f64 on buildings | 1 where a pre-demolition audit is done (a policy control's result; unconnected: `audit` everywhere). |
| `required` | f64 on buildings | 1 where deconstruction is required (a policy control's result; unconnected: `require` everywhere). |
| `levy` | f64 on global | The landfill levy, $/t (e.g. 'Waste recovery''s `levy_now`; unconnected: `levy`). |
| `recovery` | \[f64; 8\] on global | Share of each material's waste recycled rather than landfilled ('Waste recovery''s; unconnected: `recycled_share`). |
| `grant` | f64 on global | A grant for each site deconstructed, $ (unconnected: `grant`). |
| `rebate` | f64 on global | A levy rebate for each tonne recovered, $/t (unconnected: `rebate`). |
| `deconstructions` | f64 on global | Sites deconstructed (construction projects' `deconstructions`, connected a step late), each paid the grant from its budget. |

## Outputs

| Port | Carries | |
|---|---|---|
| `deconstruct` | f64 on buildings | Chance it is deconstructed when cleared (1 where required). |
| `deconstruct_required` | f64 on buildings | 1 where deconstruction is required. |
| `salvage` | \[f64; 8\] on buildings | Share of each material deconstruction recovers in a reusable state. |
| `demolish_salvage` | \[f64; 8\] on buildings | Share of each material mechanical demolition recovers (what contractors pull out anyway). |
| `strip_salvage` | \[f64; 8\] on buildings | Share of each material a refit's careful strip-out recovers. |
| `salvage_value` | f64 on buildings | What a yard would pay for what deconstruction recovers, $. |
| `deconstruction_gain` | f64 on buildings | What deconstruction gains over demolition as the contractor sees it, $ (negative: it costs more). |
| `grant_left` | f64 on global | The grant's budget left this financial year, $. |
| `grants_paid` | f64 on global | Grants paid this step, $. |
| `deconstruction_chance` | f64 on global | Buildings' chance of deconstruction, weighted by floor area. |
| `auditing` | u8 on global | 1 while any building is audited. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `audit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | 1: every building audited, when `audited` isn't connected. |
| `awareness` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of the salvage's worth a contractor sees without a pre-demolition audit. |
| `base_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 |  |
| `deconstruction_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.6 | Deconstruction takes this many times as long (as construction projects': full deconstruction 55–60% longer in NSW case studies). (×) |
| `demolition_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Working days to demolish, plus `demolition_days_per_1000` per 1,000 m² (as construction projects'). (days) |
| `demolition_days_per_1000` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Working days per 1,000 m² demolished. (days) |
| `extra_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | What deconstruction costs more than demolition, a square metre of floor area: its labour (about 2.9 person-hours a square metre against 0.3, Portland 2018; Vancouver's houses about CAD 50/m² more). ($/m²) |
| `functions` | see the app | Which uses are RASMI's single-family (RS), multifamily (RM) or non-residential (NR) types, as for 'Material stocks'. |
| `grant` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Grant for each site deconstructed, when `grant` isn't connected. ($) |
| `grant_budget` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The grant's budget each financial year (the run's; 0: unlimited); the first year has the share of it still to run. ($/yr) |
| `haul_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Cost of hauling a tonne a kilometre. ($/t/km) |
| `holding_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | What each month the site waits costs, a square metre of floor area: finance and rent forgone (judgement: about 5% a year on inner Melbourne property). ($/m²/month) |
| `kinds` |  |  |
| `landfill_fee` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 144 | The landfill's gate fee without the levy or GST (Melbourne Regional Landfill's construction waste from July 2026: $353.03 with GST, $177.19 of it levy). ($/t) |
| `levy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 177.19 | The landfill levy when `levy` isn't connected (metropolitan industrial waste, 2026–27). ($/t) |
| `rebate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Levy rebate per tonne recovered, when `rebate` isn't connected. ($/t) |
| `recycle_fee` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 305 | A recycler's gate fee for the material, without GST (Cleanaway Brooklyn's clean timber: $335 with GST; mulchers refuse demolition timber). ($/t) |
| `recycled_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Share of the material's waste recycled when `recovery` isn't connected. |
| `reference_levy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 177.19 | The levy under which buildings deconstruct at `base_share` (2026–27's). ($/t) |
| `require` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | 1: deconstruction required for every building, when `required` isn't connected. |
| `sensitivity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | How much the log odds of deconstructing rise for each $1,000 it gains over demolition (judgement). (1/$1,000) |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for the grant's financial years. Empty: the run's. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `yard_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Haul to a yard (Kensington to Spotswood's and Braybrook's reclaimed timber yards: 5–6 km in a straight line). (km) |
| `yard_pays` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Share of a kind's reclaimed price a yard pays for it as recovered (judgement: salvage of steel, bricks and timber returns $800–12,000 a house). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
