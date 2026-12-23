---
title: "Social housing"
description: "Public and community housing and its register: new and lost dwellings, vacancies let to transfers, priority access and the register of interest, households leaving, and applications arriving with…"
editUrl: false
---

`housing/social`

Public and community housing and its register: new and lost dwellings, vacancies let to transfers, priority access and the register of interest, households leaving, and applications arriving with need (renters in stress, the newly homeless) and leaving by allocation or withdrawal. The register holds still at the start; it grows when need rises or lettings fall short.

## How it works

Public and community housing and its register, quarterly, for the region. Dwellings change by `public_built`, `public_lost` and `community_built` (connected programmes, or the `public_build`, `public_loss` and `community_build` rates); `untenantable` of them can't be let. Each quarter `relet` of the lettable vacancies are let: `transfer_share` to transfers, then `priority_share` of the rest to priority access and the remainder to the register of interest (what one list can't take goes to the other); `exit_rate` of households leave a year. Applications arrive at base rates growing with `growth` (or `inflow_growth`) and moving with `need` (any index: renters in stress, the scarcity of affordable lettings) by `need_elasticity`, with `homeless_inflow_share` of priority access's inflow moving instead with newly homeless households applying (`homeless_applicants`, relative to its start), and leave by allocation, withdrawal (`withdrawal`) or, from the register of interest, by moving to priority access (`upgrade`). The base rates are set so the register holds still at its starting size (`start_priority`, `start_interest`, `start_transfers`; Victoria's at 30 June 2016 by default) with the stock's lettings at steady state, where new lettings match exits (`start_tenancies`, else that steady state). A connected addition below 0 is a loss. Outputs: dwellings, tenancies, vacant, the three lists and new applications, allocations (new, priority, transfers, to homeless households: `homeless_share` of priority lettings), exits, and years to clear the register at today's pace.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `public_built` | f64 on global | Public dwellings added this step (a programme as a Time series, say; less than 0: lost). Unconnected: `public_build` a year. |
| `public_lost` | f64 on global | Public dwellings demolished, sold or transferred this step. Unconnected: `public_loss` a year. |
| `community_built` | f64 on global | Community dwellings added this step (the Big Housing Build's, say; less than 0: lost, as when counts fall). Unconnected: `community_build` a year. |
| `need` | f64 on global | Need for social housing now, any index (low-income renters in stress, or the scarcity of affordable lettings, 1 ÷ their share): inflows to the register move with it, relative to its start. Unconnected: none. |
| `growth` | f64 on global | Households in the region now, any index: inflows grow with it. Unconnected: `inflow_growth`. |
| `homeless_applicants` | f64 on global | Newly homeless households applying for priority access this step (from homelessness; delayed): the share of priority access's inflow from them (`homeless_inflow_share`) moves with their number, relative to its first. Unconnected: that share moves with need, as the rest. |

## Outputs

| Port | Carries | |
|---|---|---|
| `public_dwellings` | f64 on global | Public housing dwellings. |
| `community_dwellings` | f64 on global | Community housing dwellings. |
| `dwellings` | f64 on global | Social housing dwellings. |
| `tenancies` | f64 on global | Households in social housing. |
| `vacant` | f64 on global | Social dwellings vacant (lettable or not). |
| `priority` | f64 on global | Applications on priority access. |
| `interest` | f64 on global | Applications on the register of interest. |
| `transfers` | f64 on global | Transfer applications. |
| `applications` | f64 on global | New applications (priority access and the register of interest). |
| `allocations` | f64 on global | Households newly housed this step. |
| `priority_allocations` | f64 on global | Households newly housed from priority access this step. |
| `transfer_allocations` | f64 on global | Transfers housed this step. |
| `homeless_allocations` | f64 on global | Households newly housed this step who were homeless. |
| `exits` | f64 on global | Households leaving social housing this step. |
| `wait_years` | f64 on global | New applications ÷ new households housed a year: years to clear the register at today's pace. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `community` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 14000 | Community housing dwellings at the start (Victoria 2016: 14,236). (dwellings) |
| `community_build` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 400 | Community dwellings added a year when `community_built` isn't connected (Victoria 2011–2021: about 400 a year; 2021–2025, with the Big Housing Build, about 1,150). (dwellings/yr) |
| `exit_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Households leaving a year (Victoria's public housing: 4.4–6.0% in 2013–14 to 2024–25). (1/yr) |
| `homeless_inflow_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Share of priority access's inflow at the start from newly homeless households (judgement; the register's 'homeless with support' category is a large share of priority access). |
| `homeless_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Share of priority access lettings to households who were homeless (judgement). |
| `inflow_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Growth of inflows a year when `growth` isn't connected (households' growth). (1/yr) |
| `need_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Inflows' response to need (judgement until calibrated). |
| `priority_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Share of new applicants' lettings to priority access (judgement; nationally 73–87% of new public housing allocations were to households in greatest need in 2009–10 to 2024–25). |
| `public` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 64000 | Public housing dwellings at the start (Victoria 2016: 64,241; AIHW Housing assistance in Australia). (dwellings) |
| `public_build` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 300 | Public dwellings added a year when `public_built` isn't connected (judgement: renewal about matching losses, as public housing held near 64,000 from 2010 to 2025). (dwellings/yr) |
| `public_loss` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 300 | Public dwellings lost a year when `public_lost` isn't connected. (dwellings/yr) |
| `relet` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Share of lettable vacancies let each quarter. |
| `start_interest` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 22000 | Applications on the register of interest at the start (30 June 2016: 22,129). (applications) |
| `start_priority` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10000 | Applications on priority access at the start (Victoria, 30 June 2016: 10,026). (applications) |
| `start_tenancies` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Households in social housing at the start, at most the lettable dwellings (Victoria 2016: 76,471 households in 78,477 public and community dwellings). 0: the steady state, where new lettings match exits. The register's inflows are set from the steady state either way, so tenancies away from it change lettings for a while. (households) |
| `start_transfers` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 7400 | Transfer applications at the start (30 June 2016: 7,445). (applications) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `transfer_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Share of lettings to transfers (Victoria's public housing: 1,300–2,200 transfers a year against 2,500–4,200 new allocations). |
| `untenantable` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Share of dwellings that can't be let (Victoria's public housing: 95–98% occupied in 2014–2025). |
| `upgrade` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Applications moving from the register of interest to priority access a year (judgement). (1/yr) |
| `withdrawal` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Applications withdrawn or closed a year (judgement until calibrated). (1/yr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
