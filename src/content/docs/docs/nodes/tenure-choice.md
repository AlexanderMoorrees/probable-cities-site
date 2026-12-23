---
title: "Tenure (owning and renting)"
description: "Households by zone in cells of the reference person's age × the region's income quintile × tenure: they age, renters buy as what they can borrow, the deposit and the cost of owning allow, owners pay…"
editUrl: false
---

`tenure/choice`

Households by zone in cells of the reference person's age × the region's income quintile × tenure: they age, renters buy as what they can borrow, the deposit and the cost of owning allow, owners pay off and sell, and each age band follows the households the population forms.

## How it works

Each zone's households in cells of the reference person's age band (`bands`; by default 15–24, …, 75+) × the region's income quintile × tenure (`tenures`, each 'label: role'; by default owned outright, with a mortgage, renting privately, renting social). Each year each band passes up those at its top (a tenth of a ten-year band; of the 15–24s, those 20–24 among the population's heads at a fifth); renters buy at `buy_rate` by age, scaled by what their quintile can borrow against the price (`capacity_multiple` × income ÷ the loan, capped at 1), the years to save a deposit and the cost of owning against renting, each against the zone's start; mortgaged owners pay off (`payoff_rate`); owners sell and rent (`sell_rate`); each band then follows the households the population heads (connect the cohort population's `heads`, by its bands, `cohort_bands`, shared between tenure's by the years they overlap; unconnected, each zone's households are spread by `heads_profile`, Greater Melbourne's by default). A tenure in the role `other` (rent-free, a life tenure scheme) is carried as the data give it: no transitions in or out, in neither owners nor renters, owner-occupied in the ledger. It starts from `initial_tenure` (the Census's households by age × tenure) or Australia's 2021 ownership by age. Outputs: households by tenure, owners, renters, ownership (by age too), renters buying, and the region's.

The cohort population ([`population/zonal_cohort`](../../nodes/population-zonal-cohort/)) can form households from **headship rates** (`households_from = headship`): people × households per person by age band, from `headship` or a profile scaled to each zone's household size, falling with rent-to-income above its start (`formation_elasticity`, weighted to young adults). It gives `household_size` and `heads` in either mode.

`buy_scale` sets the level of buying (with `buy_rate` its shape across ages); when a band's households fall, renters leave at `renter_exits` times owners' rate; `social_renting` splits each band's renters at the start (from the Census); and at the start a full income quintile passes the owners it can't hold to the others. With `dwellings` connected, the model keeps the zones' **dwellings by tenure** as a ledger stock (`dwellings_by_tenure`: owner-occupied, private rental, social rental, short stay, vacant): new dwellings arrive vacant from the `completed` account, demolitions take empty ones first and go to `demolished`, and changes of tenure pass through `changed_tenure`, whose entries sum to zero; the engine audits it every step. `vacancy` is the share empty.

The cohort population can also follow the region's people as observed (`population_target`, a Time series of the estimated resident population: net migration makes up the difference), settle movers where people of their ages live (`age_sorting`), and give net migrants since the start their own headship (`migrant_headship`, a multiple of the residents' at their ages; they leave first when net migration turns negative). It gives `region_household_size`.

**Who fills new dwellings**: with `dwelling_mix` connected (occupied dwellings by type now, by default by bedrooms: none or 1, 2, 3, 4, 5 or more, such as TableBuilder's counts at three Censuses interpolated), the dwellings a zone has added since the start hold households of their type's size (`mix_sizes`, the region's people per dwelling of each type at the start: Greater Melbourne's 1.32, 1.83, 2.62, 3.42 and 4.17 in 2011), moved as the region's own size moves; the rest hold the zone's own. A zone whose own size counts people beyond its households (residents of student halls) counts the added dwellings' people alike. `mix_effect` (1) scales it. With `sorting_to = start`, movers follow each zone's ages at the start rather than its people's now, so a zone's ageing doesn't carry over to those replacing them.

**Investors living in each zone**: owners in the top two income quintiles (`investors_upper`) and the bottom three (`investors_lower`), owners 65 and over (`investors_older`, added) and renters (`investors_renters`) at their rates give `investors` and `region_investors`, individuals with a rental property as the ATO counts them, where they live.

The agent population's leaving home answers rent-to-income (`formation_elasticity`), and it gives headship by the Census's bands.

Occupied dwellings by bedrooms at the three Censuses fill new dwellings.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `heads` | \[f64; 11\] on zones | Households by the reference person's age band in the population's bands (`cohort_bands`; by default the Census's eleven), from the population's heads. Unconnected: `households` with Melbourne's profile. |
| `households` | f64 on zones | Households now, when `heads` isn't connected. |
| `initial_tenure` | \[f64; 28\] on zones | Households at the start by the reference person's age band (`bands`; by default 15–24, …, 75+) × tenure (`tenures`; by default owned outright, with a mortgage, renting privately, renting social), age-major, e.g. from the Census. Unconnected: Australia's ownership by age. |
| `social_renting` | f64 on zones | Share of renting households in social housing at the start (the Census's renters from a state housing authority or a community housing provider): where given, it splits each band's renters, in place of initial\_tenure's split. Unconnected: initial\_tenure's split, or `social_share`. |
| `dwellings` | f64 on zones | Private dwellings now, occupied and empty (from development, or the Census): the ledger's dwellings by tenure. Unconnected: one per household, none empty. |
| `income` | f64 on zones | Median weekly household income at the start, $ (Census). |
| `price` | f64 on zones | Median dwelling price now, $ (from prices). Unconnected: buying doesn't respond to prices. |
| `rent` | f64 on zones | Median weekly rent now, $ (from prices). Unconnected: buying doesn't respond to owning against renting. |
| `income_index` | f64 on global | Income index (a wage Time series' index). Unconnected: incomes grow by `income_growth`. |
| `capacity_multiple` | f64 on global | What a buyer can borrow ÷ gross annual income (from Credit). |
| `first_home` | \[f64; 8\] on global | First home buyers' schemes now (from Credit): a lower deposit, or shared equity, below a price cap. Unconnected: none. |
| `mortgage_rate` | f64 on global | Owner-occupiers' lending rate a year (from Credit). |

## Outputs

| Port | Carries | |
|---|---|---|
| `cells` | \[f64; 140\] on zones | Households by age band × income quintile × tenure (age-major, then quintile, then tenure). |
| `tenure` | \[f64; 4\] on zones | Households by tenure, in the order of `tenures`. |
| `total` | f64 on zones | Households. |
| `owners` | f64 on zones | Households owning, outright or with a mortgage. |
| `renters` | f64 on zones | Households renting, privately or social housing (not those in a tenure in the role `other`). |
| `ownership` | f64 on zones | Share of households owning (outright or with a mortgage). |
| `ownership_by_age` | \[f64; 7\] on zones | Ownership by the reference person's age band. |
| `buyers` | f64 on zones | Renting households that bought this step. |
| `region_ownership` | f64 on global | The region's share of households owning. |
| `region_ownership_by_age` | \[f64; 7\] on global | The region's ownership by age band. |
| `region_buyers` | f64 on global | Renting households in the region that bought this step. |
| `investors` | f64 on zones | Investors living in the zone: individuals with a rental property, as the ATO counts them (a net rental profit or loss), from the households by income, age and tenure at `investors\_\*`. |
| `region_investors` | f64 on global | Investors living in the region. |
| `dwellings_by_tenure` | \[f64; 5\] on zones | Dwellings by tenure (owner-occupied, private rental, social rental, short stay, vacant), a ledger stock moved only by transfers. |
| `completed` | \[f64; 5\] on global | New dwellings: minus those that have arrived (they arrive vacant). |
| `demolished` | \[f64; 5\] on global | Dwellings demolished or lost from the stock, by their tenure when they went. |
| `changed_tenure` | \[f64; 5\] on global | Dwellings changing tenure: what has left each tenure less what has joined it (its entries sum to zero). |
| `vacancy` | f64 on zones | Share of dwellings vacant. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `afford_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Buying's response to the share of the needed loan a quintile can borrow (capped at 1). |
| `bands` | `15, 25, 35, 45, 55, 65, 75` | The reference person's age bands by their lower edges in years, the last open (default: 15–24, 25–34, …, 65–74, 75+; H3). The maps by age below are keyed by their labels ("15-24", "75+"); a band a map doesn't name takes its value averaged from the map's default bands over the households (the default heads profile) in the years they overlap. |
| `buy_rate` | `{"15-24":0.05,"25-34":0.08,"35-44":0.06,"45-54":0.04,"55-64":0.02,"65-74":0.01,"75+":0.005}` | Renters buying a year where they can borrow what the start's prices need (judgement until HILDA's transitions). (1/yr) |
| `buy_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Multiplies every band's buy rate: the level of buying, for calibration, with buy\_rate its shape across ages. |
| `capacity_multiple` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6 | What a buyer can borrow ÷ gross annual income when unconnected. |
| `cohort_bands` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The population's age bands (of `heads` and `heads_profile`) by their lower edges, the last open (default: the Census's, 0–4, 5–14, …, 85+). Their households are shared between `bands` by the years they overlap. |
| `cost_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Buying's response to the cost of owning against renting, against the start's. |
| `deposit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Deposit as a share of the price. |
| `deposit_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Buying's response to the years to save a deposit, against the start's. |
| `heads_profile` | `{"0-4":0,"15-19":0.003,"20-24":0.032,"25-34":0.18,"35-44":0.2,"45-54":0.18,"5-14":0,"55-64":0.165,"65-74":0.13,"75-84":0.08,"85+":0.03}` | Households by the reference person's age band in `cohort_bands`, as shares, when `heads` isn't connected: each zone's households spread by them (default: Greater Melbourne's people by Census band times the headship profile; other bands take it shared out by the years they overlap). |
| `households` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4000 | Households per zone when neither `heads` nor `households` is connected. (households) |
| `income` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2000 | Median weekly household income where `income` isn't connected (Greater Melbourne 2021: about $1,900). ($/wk) |
| `income_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Income growth a year when `income_index` isn't connected. (1/yr) |
| `income_odds` | `{"Q1":0.6,"Q2":0.85,"Q3":1,"Q4":1.1,"Q5":1.2}` | Relative odds of owning by income quintile at the start (judgement). |
| `income_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | Spread of log household incomes within a zone and in the region. |
| `investors_lower` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Investors per owner household in the region's bottom three income quintiles (fitted with the others to the ATO's investors by postcode in 2015–16, Greater Melbourne's SA2s). |
| `investors_older` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.33 | Investors added per owner household whose reference person is 65 or over. |
| `investors_renters` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.074 | Investors per renting household (rentvestors). |
| `investors_upper` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Investors per owner household in the top two income quintiles. |
| `mortgage_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.06 | Lending rate when unconnected. (1/yr) |
| `outright_share` | `{"15-24":0.1,"25-34":0.12,"35-44":0.2,"45-54":0.35,"55-64":0.6,"65-74":0.85,"75+":0.92}` | Share of owners without a mortgage by age band at the start (judgement). |
| `ownership` | `{"15-24":0.22,"25-34":0.43,"35-44":0.6,"45-54":0.7,"55-64":0.76,"65-74":0.8,"75+":0.8}` | Ownership by age band at the start when `initial_tenure` isn't connected (Australia 2021, AIHW). |
| `owning_costs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Rates, insurance and maintenance a year, as a share of the price. (1/yr) |
| `payoff_rate` | `{"15-24":0.01,"25-34":0.02,"35-44":0.04,"45-54":0.07,"55-64":0.1,"65-74":0.12,"75+":0.12}` | Mortgaged owners paying off their loans a year (judgement). (1/yr) |
| `renter_exits` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | When a band's households fall (deaths, moves into care, leaving the region), renters leave at this multiple of owners' rate (1: alike; renters die younger and move more). |
| `saving_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Share of income a renting household saves towards a deposit. |
| `sell_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.01 | Owners who sell and rent a year (separation, moving, downsizing; judgement). (1/yr) |
| `social_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Share of households renting social housing at the start when `initial_tenure` isn't connected (Australia 2021: 3% from state housing authorities, AIHW). |
| `tenures` | see the app | The tenures, each 'label: role' and separated by semicolons; the roles are outright, mortgage, private and social, each once, and other, any number of times (rent-free or a life tenure scheme: carried as the data give them, and owner-occupied in the ledger). Their order is that of `initial_tenure`, `tenure` and `cells`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
