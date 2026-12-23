---
title: "Population (agents)"
description: "Households and people as agents: ageing, deaths and births; adult children leaving home, partners separating and singles pairing up (matched on age and distance); households moving within the area or…"
editUrl: false
---

`agents/population`

Households and people as agents: ageing, deaths and births; adult children leaving home, partners separating and singles pairing up (matched on age and distance); households moving within the area or away, and arriving to fill empty dwellings. Households find dwellings by matching to buildings with room. A month a step by default. The layers follow: moves replace a row at its new place, derived from the old.

## How it works

Households and people month by month: ageing; deaths at the cohort model's rates by age (`mortality` × them); births to women by Australia's age-specific shape scaled to `fertility` (a total fertility rate, 1.5); adult children leaving home (`leave_home` × 5–15% a year from 18 to 34) and partners separating (`separation`, 1.2% a year), each into a household of their own when a dwelling is free; single household heads pairing up (`pairing` × 1.5–6% a year from 20 to 59), matched by deferred acceptance, women proposing, best when he is two years older and near (within `search_km`), the household of the one moving coming along; households moving within the area (`move_within`, 6% a year) or away (`move_away`, 8%, more of the young, as the cohort model's movers); and, with `arrivals`, households arriving to fill empty dwellings down to `vacancy` (3%), copies of the households at the start, the young more. Households find dwellings by matching to buildings with room, nearer first with a taste of their own; a building holds its `dwellings` (the sample's share of them) or, without them, those living there at the start with `vacancy` more. Reads people's `age`, `sex` (M or F), `relationship` (VISTA's: Self, Spouse, Child…) and `household` (row), and households' `dwelling` (building row), as [`generate/population`](../../nodes/generate-population/) gives them. A household or person that moves is replaced by a row at its new place, derived from the old; births, new households and arrivals are new rows. Outputs `age_now`, `role` and `household_number` on people; `size`, `number` and `building` on households; `occupied` and `vacant` on buildings; and population, households, births, deaths, arrivals, departures, moves, households formed, mean household size, median age and the vacancy rate.

## Inputs

| Port | Carries | |
|---|---|---|
| `households` | household layer | Households (from 'Synthetic population'). |
| `people` | person layer | Their people. |
| `buildings` | building layer | Buildings the households live in. |
| `global` | global layer | Run-wide values. |
| `age` | f64 on people | Each person's age at the start, years. |
| `sex` | category on people | Sex: M or F (unconnected, or another value: drawn, 51% female). |
| `relationship` | category on people | Relationship to the household's reference person (as VISTA words it: Self, Spouse, Child, Grandchild, …; the US NHTS's R\_RELAT, by its own labels). Unconnected: the oldest is the head, the next oldest adult a partner, the rest children. |
| `household` | f64 on people | Each person's household at the start (its row, as 'Synthetic population' gives it). |
| `dwelling` | f64 on households | Each household's building at the start (its row; missing: the nearest). |
| `rent_to_income` | f64 on global | The region's rent to income now (from affordability's mean\_rent\_to\_income; delayed): with a formation elasticity, adult children leave home less often as it rises above its first known value. Unconnected: no response. |
| `migration_pull` | f64 on global | The region's pull from migration/regional (its `pull`; delayed): households leave at `move_away` × e^−pull, more when the region's prospects, wages or housing worsen relative to elsewhere. Unconnected: 0. |
| `dwellings` | f64 on buildings | Households each building can hold (missing or unconnected: those in it at the start, with `vacancy` more spread over them). |

## Outputs

| Port | Carries | |
|---|---|---|
| `age_now` | f64 on people | Age, years. |
| `role` | category on people | Role in the household: head, partner, child or other. |
| `household_number` | f64 on people | The household's number (as `number` on the households). |
| `size` | f64 on households | People in the household. |
| `number` | f64 on households | The household's number, kept when it moves. |
| `building` | f64 on households | The building it lives in (its row; missing if none). |
| `occupied` | f64 on buildings | Households living there. |
| `vacant` | f64 on buildings | Dwellings empty. |
| `population` | f64 on global | People. |
| `household_count` | f64 on global | Households. |
| `births` | f64 on global | Births this step. |
| `deaths` | f64 on global | Deaths this step. |
| `arrivals` | f64 on global | People arriving from elsewhere this step. |
| `departures` | f64 on global | People leaving the area this step. |
| `moves` | f64 on global | Households that moved within the area this step. |
| `formed` | f64 on global | Households formed this step (leaving home, separating). |
| `mean_household_size` | f64 on global | People per household. |
| `median_age` | f64 on global | Median age, years. |
| `vacancy_rate` | f64 on global | Share of dwellings empty. |
| `headship` | \[f64; 11\] on global | Households ÷ people by the age band of the reference person, in the Census's eleven bands (0–4, 5–14, 15–19, 20–24, 25–34, …, 85+), as the cohort model's headship. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `arrivals` | on | Households arrive from elsewhere to fill empty dwellings, down to `vacancy` (off: a closed population). |
| `fertility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Total fertility rate: births a woman would have at this year's rates (Australia 2021: 1.7; inner Melbourne lower). (births/woman) |
| `fertility_shape` | `{"15-19":0.01,"20-24":0.04,"25-29":0.085,"30-34":0.12,"35-39":0.07,"40-44":0.016,"45-49":0.001}` | Births by the mother's age band, the shape `fertility` scales to its total (default: Australia's, about 2019). |
| `formation_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Fall in the rate of leaving home per unit rise in log rent-to-income above its start (0: none; as the cohort model's). |
| `leave_home` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Adult children leave home at this multiple of the usual rates (5–15% a year from 18 to 34). |
| `mortality` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Deaths at this multiple of the cohort model's rates by age. |
| `mortality_by_age` | `{"0-4":0.0008,"10-14":0.0001,"15-19":0.0003,"20-24":0.0005,"25-29":0.0005,"30-34":0.0006,"35-39":0.0008,"40-44":0.0012,"45-49":0.0018,"5-9":0.0001,"50-54":0.0026,"55-59":0.004,"60-64":0.006,"65-69":0.0095,"70-74":0.015,"75-79":0.026,"80-84":0.048,"85+":0.13}` | Chance a year of dying by age band, before `mortality` scales it (default: approximate Australian rates). (1/yr) |
| `move_away` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Share of households leaving the area a year (more of the young, as in the cohort model). (1/yr) |
| `move_within` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.06 | Share of households moving to another dwelling in the area a year. (1/yr) |
| `movers_in_profile` | `{"0-4":0.03,"10-14":0.01,"15-19":0.1,"20-24":0.32,"25-29":0.26,"30-34":0.13,"35-39":0.06,"40-44":0.03,"45-49":0.02,"5-9":0.01,"50-54":0.01,"55-59":0.01,"60-64":0.005,"65-69":0.005,"70-74":0,"75-79":0,"80-84":0,"85+":0}` | Ages of people moving in, as shares by band (default: an inner city's, mostly young adults; judgement). |
| `movers_out_profile` | `{"0-4":0.8,"10-14":0.8,"15-19":0.6,"20-24":0.8,"25-29":1,"30-34":1.5,"35-39":1.5,"40-44":1,"45-49":0.6,"5-9":0.8,"50-54":0.5,"55-59":0.4,"60-64":0.3,"65-69":0.3,"70-74":0.3,"75-79":0.3,"80-84":0.3,"85+":0.3}` | Relative propensity to move away by band (judgement). |
| `pairing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Single adults start living with a partner at this multiple of the usual rates (1.5–6% a year from 20 to 59). |
| `relationship_labels` | see the app | How the survey's relationship labels map to roles: `label, label = role` separated by ';' (roles: head, partner, child, other). Labels left out are `other`, and are reported. |
| `search_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | How far households look for a dwelling, and singles for a partner. (km) |
| `separation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.012 | Share of couples separating a year. (1/yr) |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Share of dwellings empty that arrivals leave (and that buildings without `dwellings` have room for). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
