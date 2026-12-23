---
title: "Population (zones, cohorts)"
description: "People by zone and age band (by default the Census's eleven): deaths, births and ageing each year, then movers and the region's net migrants placed where there is room in the housing, in proportion…"
editUrl: false
---

`population/zonal_cohort`

People by zone and age band (by default the Census's eleven): deaths, births and ageing each year, then movers and the region's net migrants placed where there is room in the housing, in proportion to each zone's attractiveness.

## How it works

People by zone in age bands: `bands`, by their lower edges, the last open (by default the Census's eleven: 0–4, 5–14, 15–19, 20–24, 25–34, …, 75–84, 85+). The ports by age follow them, and the maps by age (`age_profile`, `mortality`, `migrant_profile`, `headship_profile`, `formation_weights`) are keyed by their labels, a band a map doesn't name taking the defaults rebanded. Each year: deaths (`mortality` by band, ABS Life Tables 2019–2021 by default), births (`fertility` 0.026 per person aged 15–44, a band partly within those ages counting for its share: a total fertility of 1.6 over 30 years, half of them women), ageing (a band passes 1 / its width of its people up), then **moving**: `turnover` (10%; about one in nine people had moved in the year before the 2021 Census) leave their zone, and they and the region's `net_migration` (with the migrants' age profile, mostly young adults) are placed where the housing has room, (`dwellings` − `held_dwellings`) × `household_size` × (1 − `vacancy`, 10%: the Census's share of private dwellings unoccupied), in proportion to `attractiveness` × room. `held_dwellings` are off the market: holiday homes and long-empty dwellings, the unoccupied stock beyond the normal vacancy (without it, a zone with many holiday homes looks like empty housing and fills: Point Nepean, 59% unoccupied in 2021, grew from 19,800 to 52,400 people in the projection). If no zone has room, people still arrive, spread over what the housing holds so every zone gets equally more crowded (spread by attractiveness, the most attractive zones took the region's whole shortfall: the CBD doubled its people with no new housing) and `pressure` rises above 1. For part of a city, `overflow_stays` (default 1) is the share of those who find no room that still crowd in; the rest settle elsewhere, still counted in `pressure` and `household_growth`. `start_excess` (default 0) keeps room for the share of each zone's starting people beyond what its private dwellings hold (residents of student halls and other non-private dwellings). Without `dwellings`, movers go where people are. Household sizes are each zone's (Census G02), or `household_size` where a zone has none, moved by `size_trend` a year (0: held at the start, the earlier behaviour); smaller households mean more households, and more demand for dwellings, for the same people. Without `initial_age`, each zone's people start in `age_profile`'s shares (Greater Melbourne's, 2021, by default). Outputs: `population`, `age`, `households`, `crowding` (people ÷ what the housing holds), and run-wide `total_population`, `pressure` and `household_growth` (a flow, for development's demand).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `initial_age` | \[f64; 11\] on zones | People per age band (`bands`) at the start (by default 0–4, 5–14, 15–19, 20–24, 25–34, 35–44, 45–54, 55–64, 65–74, 75–84, 85+), e.g. from the Census (the ABS's table G01, the US ACS's B01001). Unconnected: `initial_population` with Melbourne's age profile. |
| `initial_population` | f64 on zones | People at the start, when `initial_age` isn't connected. |
| `dwellings` | f64 on zones | Dwellings now (from development; delayed). Unconnected: housing doesn't limit where people go. |
| `held_share` | f64 on zones | Share of dwellings off the market (holiday homes, long-term empty), new ones included: not available to residents. E.g. the Census's unoccupied private dwellings beyond the normal vacancy, as a share of all. Unconnected: none. |
| `household_size` | f64 on zones | People per occupied dwelling (Census G02 average household size). |
| `attractiveness` | f64 on zones | Relative pull on movers (1 = average), e.g. from residential sorting. |
| `net_migration` | f64 on global | People arriving in the region in the step, net of those leaving (overseas and interstate; e.g. migration/regional's `net_migration`). Unconnected: the `net_migration` parameter, a year. |
| `population_target` | f64 on global | The region's people as observed (e.g. the ABS's estimated resident population or the US Census Bureau's estimates, as a Time series read at the step's end): net migration each step is whatever keeps the region's people growing as it does from the start, in place of `net_migration`. Unconnected: `net_migration`. |
| `headship` | \[f64; 11\] on zones | With households from headship: households per person by age band at the start (the Census's household reference persons ÷ people). Unconnected: the headship profile, scaled to each zone's household size. |
| `rent_to_income` | f64 on zones | Rent to income now (from affordability; delayed): with households from headship and a formation elasticity, headship falls as it rises above its start. |
| `dwelling_mix` | \[f64; 5\] on zones | Occupied dwellings now by type, in the order of `mix_sizes` (by default by bedrooms: 0–1, 2, 3, 4, 5 or more; e.g. the Censuses' counts interpolated between them, or what development builds). Dwellings added since the start hold households of their type's size (who fills new dwellings); the rest, the zone's own. Unconnected: every dwelling holds the zone's own. |
| `mortality_factor` | \[f64; 11\] on zones | Each band's deaths as a multiple of its mortality rate (from health impacts, the change in exposure since the start; delayed). Missing, 0 or unconnected: 1. |

## Outputs

| Port | Carries | |
|---|---|---|
| `population` | f64 on zones | People now. |
| `age` | \[f64; 11\] on zones | People per age band now. |
| `households` | f64 on zones | Households now (people ÷ household size). |
| `household_size` | f64 on zones | People per household now. |
| `heads` | \[f64; 11\] on zones | Households by the age band of the person heading them (their reference person): people × headship (from sizes, the headship profile scaled to the households). |
| `crowding` | f64 on zones | People ÷ what the housing holds at the normal vacancy (1 = full; NaN without dwellings). |
| `total_population` | f64 on global | People in the region. |
| `region_household_size` | f64 on global | People per household in the region. |
| `pressure` | f64 on global | People wanting housing ÷ what the housing holds (1 = balanced). |
| `household_growth` | f64 on global | Households added this step (net); at the start, those expected in the first step. |
| `deaths` | \[f64; 11\] on zones | Deaths in the step by age band (at the start, those expected in the first step), for health impacts' attributable deaths. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `age_profile` | `{"0-4":0.062,"15-19":0.059,"20-24":0.069,"25-34":0.16,"35-44":0.147,"45-54":0.124,"5-14":0.124,"55-64":0.109,"65-74":0.084,"75-84":0.046,"85+":0.02}` | Each zone's people by age band at the start when `initial_age` isn't connected (shares; default: Greater Melbourne, 2021 Census G01). |
| `age_sorting` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | How movers' and migrants' ages follow the zones they settle in: 0, every zone takes them alike; 1, each zone takes them in proportion to its own ages (young adults to the inner city, families to the suburbs), each zone still taking as many as its room allows. |
| `bands` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The age bands by their lower edges in years, the last open (default: the Census's, 0–4, 5–14, 15–19, 20–24, 25–34, … 75–84, 85+; H3). The maps below are keyed by the bands' labels ("0-4", "25-34", "85+"); a band a map doesn't name takes its value rebanded from the map's Census bands (counts shared by the years they overlap, rates averaged over the default age profile's people there). |
| `fertility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.026 | Births per person aged 15–44 per year (total fertility 1.6, ABS Births 2021, over 30 years, half of them women). (1/yr) |
| `formation_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | With households from headship: fall in headship per unit rise in log rent-to-income above its start, times each band's weight (0: none; Haurin, Hendershott and Kim found young adults' headship falls as real rents rise). |
| `formation_weights` | `{"0-4":0,"15-19":0.5,"20-24":1,"25-34":1,"35-44":0.5,"45-54":0,"5-14":0,"55-64":0,"65-74":0,"75-84":0,"85+":0}` | Each band's weight in headship's response to rents (young adults 1). |
| `headship_profile` | `{"0-4":0,"15-19":0.02,"20-24":0.17,"25-34":0.42,"35-44":0.5,"45-54":0.53,"5-14":0,"55-64":0.56,"65-74":0.6,"75-84":0.66,"85+":0.62}` | Households per person by band (approximate Australian rates; judgement): with households from headship and `headship` unconnected, scaled in each zone to its household size at the start; from sizes, how `heads` shares a zone's households between bands. |
| `household_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2.6 | People per household when `household_size` isn't connected or a zone has none (Greater Melbourne 2021: 2.6). (people) |
| `households_from` | `size` | Households from each zone's household size (moved by size\_trend), or from headship rates by age band (households per person), so household sizes follow ages and, with a formation elasticity, rents. One of `size`, `headship`. |
| `initial_population` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10000 | People per zone at the start when `initial_population` isn't connected. (people) |
| `migrant_headship` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | With households from headship: net migrants' headship as a multiple of the residents' at their ages where they settle (1: the same; below 1: recent arrivals share, or live in larger families, more), so zones that take many of them have larger households; other than 1, they also leave first when net migration turns negative. |
| `migrant_profile` | `{"0-4":0.05,"15-19":0.07,"20-24":0.22,"25-34":0.33,"35-44":0.12,"45-54":0.05,"5-14":0.08,"55-64":0.04,"65-74":0.03,"75-84":0.01,"85+":0}` | Age profile of net migrants (shares; ABS Overseas Migration). |
| `mix_effect` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | With `dwelling_mix`: how fully the dwellings added since the start take their type's size rather than the zone's own (1: fully; 0: not at all). |
| `mix_sizes` | `1.32, 1.83, 2.62, 3.42, 4.17` | With `dwelling_mix`: people per occupied dwelling of each type across the region at the start, in the order of the mix's elements; their number is the mix's (default: by bedrooms 0–1, 2, 3, 4 and 5 or more, Greater Melbourne at the 2011 Census). Dwellings added since the start hold these, moved as the region's own household size moves. |
| `mortality` | `{"0-4":0.0007,"15-19":0.0003,"20-24":0.0004,"25-34":0.0005,"35-44":0.0009,"45-54":0.0021,"5-14":0.0001,"55-64":0.005,"65-74":0.0115,"75-84":0.033,"85+":0.13}` | Deaths per person per year by age band (default: Australia, ABS Life Tables 2019–2021). (1/yr) |
| `net_migration` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60000 | Net migration into the region when `net_migration` isn't connected (Greater Melbourne averaged about 80,000 a year in 2011–2019; ABS Regional Population). (people/yr) |
| `overflow_stays` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Share of the movers and migrants who find no room that still move in, crowding the housing. 1 for a whole region (they have nowhere else to go); lower for part of a city, whose overflow settles elsewhere in it (they still count in pressure and in the demand for dwellings that year). |
| `size_trend` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Change a year in every zone's household size (−0.005: households 0.5% smaller each year, so the same people need more dwellings). (1/yr) |
| `sorting_to` | `now` | With `age_sorting`: whose ages a zone's movers and migrants follow: its people's now, or its people's at the start (the people its housing has held, so that a zone's ageing doesn't carry over to those replacing them). One of `now`, `start`. |
| `start_excess` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Share of the people above what a zone's private dwellings hold at the start that it keeps room for: residents of student halls, hostels and other non-private dwellings, which the Census counts as people but not as private dwellings. 0 treats them as crowding; 1 keeps room for all of them. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `turnover` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Share of each zone's people who move each year (Census 2021: about 1 in 9 had a different address a year earlier). (1/yr) |
| `vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Share of private dwellings empty on a normal night (Census 2011 and 2021, Greater Melbourne: about 10%, counting holiday homes and those between residents). With dwellings from the Census's total private dwellings, less the share held off the market beyond it (held\_share), this makes the housing full at the start. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
