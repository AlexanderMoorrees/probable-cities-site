---
title: "Demographics (cohorts)"
description: "A cohort-component population model by five-year age band and housing tenure: ageing, deaths, births, renters buying, and turnover that keeps an inner city young."
editUrl: false
---

`demographics/cohort`

A cohort-component population model by five-year age band and housing tenure: ageing, deaths, births, renters buying, and turnover that keeps an inner city young. Connected to the housing stock, the population follows it, and new dwellings bring in mostly young renters. Reports the electorate by tenure and age for a political model.

## How it works

A cohort-component model: 18 five-year age bands, each split into renters and owners. Each year it applies, in order:

1. **Deaths and ageing.** Approximate Australian mortality; a fifth of each band moves to the next.
2. **Births.** `fertility` (0.012) per person aged 15–44, with the tenure of people aged 25–44.
3. **Buying.** Renters aged 25–54 become owners at `ownership_rate` (2% a year).
4. **Turnover.** A share of residents (`turnover`, 10% a year) moves away, mostly people in their late twenties to early forties. As many movers arrive, mostly aged 15–34, renting at `renter_share_new` (75%). This keeps an inner city young.
5. **Growth.** With `dwellings` connected, the population follows the housing stock at the people-per-dwelling of the first step. Otherwise `net_migration` people arrive each year.

**Outputs.** It reports the electorate in the political model's six groups, plus `population`, `renter_share` (of adults) and `median_age`.

**Defaults.** Deaths and movers by age band are parameters (`mortality_by_age`, Australia's approximate rates; `movers_in_profile`, `movers_out_profile`), as in the agent population, which also takes `fertility_shape` (births by the mother's age band, Australia's). The starting age profile is the 2021 Census for the City of Melbourne: 149,615 people, median age 30 ([ABS QuickStats](https://www.abs.gov.au/census/find-census-data/quickstats/2021/LGA24600)). Renter shares by age (70% of children, 85% of 15–34, 55% of 35–54, 30% of 55+) are assumptions. With them, about 69% of adults rent; the Census found 67% of households renting.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `dwellings` | f64 on global | Dwellings now (from development; delayed). Unconnected: `net_migration` sets growth. |
| `net_migration` | f64 on global | People arriving in the step, net of those leaving (e.g. from migration/regional). Not with `dwellings` connected (people then follow the housing). Unconnected: the `net_migration` parameter. |

## Outputs

| Port | Carries | |
|---|---|---|
| `voters` | \[f64; 6\] on global | People 18 and over: renters 18–34, 35–54, 55+, then owners. |
| `population` | f64 on global | People. |
| `renter_share` | f64 on global | Share of adults who rent. |
| `median_age` | f64 on global | Median age, years. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `age_profile` | `{"0-4":4354,"10-14":2554,"15-19":6310,"20-24":25180,"25-29":29656,"30-34":23304,"35-39":14462,"40-44":8706,"45-49":6306,"5-9":3188,"50-54":5432,"55-59":4930,"60-64":4309,"65-69":3535,"70-74":3059,"75-79":1911,"80-84":1232,"85+":1188}` | People by age band at the start. (people) |
| `fertility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.012 | Births per person aged 15–44 per year. (1/yr) |
| `mortality` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Deaths at this multiple of the usual rates by age. |
| `mortality_by_age` | `{"0-4":0.0008,"10-14":0.0001,"15-19":0.0003,"20-24":0.0005,"25-29":0.0005,"30-34":0.0006,"35-39":0.0008,"40-44":0.0012,"45-49":0.0018,"5-9":0.0001,"50-54":0.0026,"55-59":0.004,"60-64":0.006,"65-69":0.0095,"70-74":0.015,"75-79":0.026,"80-84":0.048,"85+":0.13}` | Chance a year of dying by age band, before `mortality` scales it (default: approximate Australian rates). (1/yr) |
| `movers_in_profile` | `{"0-4":0.03,"10-14":0.01,"15-19":0.1,"20-24":0.32,"25-29":0.26,"30-34":0.13,"35-39":0.06,"40-44":0.03,"45-49":0.02,"5-9":0.01,"50-54":0.01,"55-59":0.01,"60-64":0.005,"65-69":0.005,"70-74":0,"75-79":0,"80-84":0,"85+":0}` | Ages of people moving in, as shares by band (default: an inner city's, mostly young adults; judgement). |
| `movers_out_profile` | `{"0-4":0.8,"10-14":0.8,"15-19":0.6,"20-24":0.8,"25-29":1,"30-34":1.5,"35-39":1.5,"40-44":1,"45-49":0.6,"5-9":0.8,"50-54":0.5,"55-59":0.4,"60-64":0.3,"65-69":0.3,"70-74":0.3,"75-79":0.3,"80-84":0.3,"85+":0.3}` | Relative propensity to move away by band (judgement). |
| `net_migration` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | People arriving (or leaving, if negative) per year when `dwellings` isn't connected. (people/yr) |
| `ownership_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Share of renters aged 25–54 who become owners each year. (1/yr) |
| `renter_share_18_34` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Share of people aged 15–34 who rent, at the start. |
| `renter_share_35_54` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.55 | Share of people aged 35–54 who rent, at the start. |
| `renter_share_55_plus` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Share of people aged 55 and over who rent, at the start. |
| `renter_share_children` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | Share of children (0–14) in renting households at the start. |
| `renter_share_new` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.75 | Share of people moving in who rent. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `turnover` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Share of residents replaced by movers each year. (1/yr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
