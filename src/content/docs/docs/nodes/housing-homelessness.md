---
title: "Homelessness"
description: "People without a home in the region: entries rising as affordable lettings grow scarce (and with low-income renters' number), exits to social housing (its lettings to homeless households), to private…"
editUrl: false
---

`housing/homelessness`

People without a home in the region: entries rising as affordable lettings grow scarce (and with low-income renters' number), exits to social housing (its lettings to homeless households), to private rentals (easier with more affordable lettings and more services) and otherwise. The start holds still; the Census's estimates are the check.

## How it works

People without a home in the region (the Census's definition), quarterly. Entries move with the scarcity of affordable lettings (the start's `affordable_share` ÷ now's, from the submarkets; `entry_elasticity`) and with low-income renters (`low_income_renters`); exits go to social housing (`social_allocations`, homeless households housed, × `household_size`; else `social_exit` a year), to private rentals (`private_exit`, × (affordable share ÷ its start)^`exit_elasticity` × (`services` ÷ its start)^`service_elasticity`) and otherwise (`other_exit`). Entries at the start are set so it holds still, again when social housing's lettings first arrive through a delayed connection. Outputs: people and households homeless, entries, exits by destination, and newly homeless households applying for priority access (`apply_share`, for social housing).

On the Report's affordable lettings, the register's new applications come within a log RMS of 0.063 of Homes Victoria's 2016–2026 and homelessness rises 5% and 36% from 2011 to the 2016 and 2021 Censuses (+11% and +37%); chained, affordable lettings track the Report's to 2023 and then miss its recovery (income support rose faster than the CPI); rents by type keep their 2011 relatives, no better than holding them.

Against the data: houses' approvals within 10% in 13 of 15 years, apartments' completions by SA2 correlating 0.80 with the infill record and 0.79 with the major sites, the price–cost gap 73% in mid-2016 (Kendall and Tulip: 69%); it misses the 2015–18 apartment boom and approvals holding up after 2022, so completions fall short from 2015.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `affordable_share` | f64 on global | Share of new lettings affordable to low-income households now (from the submarkets). Unconnected: unchanged. |
| `low_income_renters` | f64 on global | Low-income renting households now, any index (from tenure's lowest quintiles, or a Time series): entries move with it. Unconnected: unchanged. |
| `services` | f64 on global | Specialist homelessness services now, any index (clients assisted or funding): private exits move with it. Unconnected: unchanged. |
| `social_allocations` | f64 on global | Homeless households newly housed in social housing this step (from social housing; delayed, its first value at the first step setting the start's entries). Unconnected: `social_exit` a year. |

## Outputs

| Port | Carries | |
|---|---|---|
| `homeless` | f64 on global | People homeless (the Census's definition: sleeping rough, in supported accommodation, staying temporarily with others, in boarding houses or severely crowded). |
| `households` | f64 on global | Homeless households. |
| `entries` | f64 on global | People becoming homeless this step. |
| `to_social` | f64 on global | People housed in social housing this step. |
| `to_private` | f64 on global | People finding private housing this step. |
| `other_exits` | f64 on global | People leaving homelessness otherwise this step. |
| `applicants` | f64 on global | Newly homeless households applying for priority access this step (for social housing). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `apply_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of newly homeless households applying for priority access (judgement). |
| `entry_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Entries' response to the scarcity of affordable lettings, the start's affordable share ÷ now's (judgement until calibrated). |
| `exit_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Private exits' response to the affordable share (judgement). |
| `household_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.6 | People per homeless household (judgement: many are single). (people) |
| `other_exit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Other exits a year per person (to family, institutions; judgement). (1/yr) |
| `private_exit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Exits to private rentals a year per person at the start's affordability and services (judgement until calibrated). (1/yr) |
| `service_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Private exits' response to services (judgement). |
| `social_exit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Exits to social housing a year per person when `social_allocations` isn't connected (judgement). (1/yr) |
| `start_homeless` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 24800 | People homeless at the start (Victoria: 22,306 at the 2011 Census, 24,817 in 2016, 30,660 in 2021; ABS Estimating Homelessness). (people) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
