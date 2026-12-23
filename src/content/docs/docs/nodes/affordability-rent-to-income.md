---
title: "Affordability (rent to income)"
description: "Rent and mortgage repayments against household incomes by zone: the rent-to-income ratio, the share of renters in rental stress (paying over 30% of income), price-to-income and mortgage-to-income."
editUrl: false
---

`affordability/rent_to_income`

Rent and mortgage repayments against household incomes by zone: the rent-to-income ratio, the share of renters in rental stress (paying over 30% of income), price-to-income and mortgage-to-income.

## How it works

Rent-to-income, price-to-income and mortgage repayments (20% deposit, 5%, 30 years) against the median household income, which grows by `income_growth` (3%). **Rental stress** is the share of renting households paying over 30% of income in rent, with incomes log-normal around the renters' median (`renter_income_ratio` 0.8 × the median; spread 0.75, ABS Survey of Income and Housing): Φ((ln(rent ÷ 0.3) − ln(renter income)) ÷ 0.75).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `rent` | f64 on zones | Median weekly rent now, $ (from prices). |
| `price` | f64 on zones | Median dwelling price now, $ (from prices). Unconnected: no purchase measures. |
| `income` | f64 on zones | Median weekly household income at the start, $ (Census G02). |
| `households` | f64 on zones | Households, to weight the regional means (from population). |
| `interest_rate` | f64 on global | Mortgage interest rate a year (from Credit; unconnected: the parameter). |

## Outputs

| Port | Carries | |
|---|---|---|
| `rent_to_income` | f64 on zones | Median rent ÷ median household income. |
| `rental_stress` | f64 on zones | Share of renting households paying more than the threshold of their income in rent. |
| `price_to_income` | f64 on zones | Median price ÷ median annual household income. |
| `mortgage_to_income` | f64 on zones | Repayments on the median price ÷ median household income. |
| `income_now` | f64 on zones | Median weekly household income now, $. |
| `mean_rent_to_income` | f64 on global | Household-weighted mean of the zones' rent-to-income. |
| `stress_share` | f64 on global | Household-weighted share of renters in rental stress. |
| `mean_price_to_income` | f64 on global | Household-weighted mean price-to-income. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `deposit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Deposit as a share of the price. |
| `income` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1900 | Weekly household income when `income` isn't connected (Greater Melbourne median 2021: $1,901). ($/wk) |
| `income_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Income growth a year (ABS Wage Price Index, Victoria, 2011–2021: about 2.5% a year, plus real gains). (1/yr) |
| `income_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.75 | Spread of household incomes within a zone (standard deviation of log income; ABS Survey of Income and Housing: about 0.7–0.8). |
| `interest_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Mortgage interest rate when `interest_rate` isn't connected (long-run average variable rate, RBA). (1/yr) |
| `rent` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 450 | Weekly rent when `rent` isn't connected (Greater Melbourne median 2021: $390). ($/wk) |
| `renter_income_ratio` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Renters' median income ÷ all households' (Census 2021, Greater Melbourne: about 0.8). |
| `term` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Loan term. (yr) |
| `threshold` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Share of income above which rent counts as stress (the 30% rule). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
