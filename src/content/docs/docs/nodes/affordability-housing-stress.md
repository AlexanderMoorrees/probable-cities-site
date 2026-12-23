---
title: "Affordability (housing stress)"
description: "Housing costs against incomes by zone: rent-to-income and rental stress as the rent-to-income variant, the 30/40 rule (renters in the bottom 40% of the region's incomes paying over 30%), mortgage…"
editUrl: false
---

`affordability/housing_stress`

Housing costs against incomes by zone: rent-to-income and rental stress as the rent-to-income variant, the 30/40 rule (renters in the bottom 40% of the region's incomes paying over 30%), mortgage stress for buyers of the median dwelling, and years to save a deposit. Interest rates and incomes can come from Credit and a wage series. A housing allowance (a share of rent above a threshold, to a maximum, for eligible renters) gives stress net of it; its default rates are Australia's Commonwealth Rent Assistance by date, so set `rent_assistance` to another allowance's, or `assistance_take_up` to 0, for anywhere else.

## How it works

The rent-to-income variant's measures, the 30/40 rule (renters in the bottom 40% of the region's incomes paying over 30% of income: the region's 40th percentile from the household-weighted mixture of zones' log-normal incomes), mortgage stress for households buying the median dwelling, and years to save a deposit, by zone and region; interest rates from Credit and incomes from a wage series' index. **Rent Assistance**: renters with incomes in the region's bottom `assistance_share` are eligible and `assistance_take_up` of them receive 75 cents a dollar of rent above a threshold, to a maximum (`rent_assistance`: dated fortnightly rates for singles without children, 2011–2026, steps where the maximum rose by 15% and 10% in September 2023 and 2024; indexed beyond); `rent_assistance` gives the weekly amount at the median rent and the `net_` measures take it off eligible renters' rent. With Credit's `first_home` connected, the deposit and loan on each zone's median dwelling follow the first home buyer schemes. **Lower-income renters' rents**: the 30/40 rule takes their rent as `lower_rent_ratio` × the zone's median, spread log-normally independently of income (`rent_spread`, 0 by default, averaged over 32 quantiles of log rent). Without a spread, everyone below the income the rent needs is in stress, so the share saturates near 1 once that income is above most lower-income renters'. Greater Melbourne's are calibrated to Victoria's measured share.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `rent` | f64 on zones | Median weekly rent now, $ (from prices). |
| `price` | f64 on zones | Median dwelling price now, $ (from prices). Unconnected: no purchase measures. |
| `income` | f64 on zones | Median weekly household income at the start, $ (Census G02). |
| `households` | f64 on zones | Households, to weight the regional measures (from population). |
| `interest_rate` | f64 on global | Mortgage interest rate a year (from Credit). |
| `income_index` | f64 on global | Income index (a wage Time series' index). Unconnected: incomes grow by `income_growth`. |
| `first_home` | \[f64; 8\] on global | First home buyers' schemes now (from Credit), for the deposit and loan on each zone's median dwelling. Unconnected: none. |
| `insurance` | f64 on zones | Insurance a dwelling, $ a year (hazard/damage's flood `premium`), added to a buyer's repayments in mortgage-to-income and mortgage stress. Unconnected: none. |

## Outputs

| Port | Carries | |
|---|---|---|
| `rent_to_income` | f64 on zones | Median rent ÷ median household income. |
| `rental_stress` | f64 on zones | Share of renting households paying more than the threshold of their income in rent. |
| `lower_income_stress` | f64 on zones | Share of renting households in the bottom 40% of the region's incomes paying more than the threshold (the 30/40 rule). |
| `price_to_income` | f64 on zones | Median price ÷ median annual household income. |
| `mortgage_to_income` | f64 on zones | Repayments on the median price, with any insurance, ÷ median household income. |
| `mortgage_stress` | f64 on zones | Share of households who, buying the median dwelling, would repay more than the threshold of their income. |
| `deposit_years` | f64 on zones | Years for a median household to save the deposit on the median dwelling. |
| `income_now` | f64 on zones | Median weekly household income now, $. |
| `rent_assistance` | f64 on zones | Rent Assistance a week for an eligible household paying the median rent, $. |
| `net_rental_stress` | f64 on zones | Rental stress with eligible renters' rent net of Rent Assistance. |
| `net_lower_income_stress` | f64 on zones | The 30/40 rule with eligible renters' rent net of Rent Assistance. |
| `mean_rent_to_income` | f64 on global | Household-weighted mean of the zones' rent-to-income. |
| `stress_share` | f64 on global | Household-weighted share of renters in rental stress. |
| `lower_income_stress_share` | f64 on global | Household-weighted share of lower-income renters in stress (the 30/40 rule). |
| `mean_price_to_income` | f64 on global | Household-weighted mean price-to-income. |
| `mean_deposit_years` | f64 on global | Household-weighted mean years to save a deposit. |
| `net_stress_share` | f64 on global | Household-weighted share of renters in rental stress after Rent Assistance. |
| `net_lower_income_stress_share` | f64 on global | Household-weighted share of lower-income renters in stress after Rent Assistance (the 30/40 rule). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `assistance_indexation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.025 | Growth of the maximum and threshold a year beyond the dated rates (indexed to the CPI each March and September). (1/yr) |
| `assistance_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.75 | Assistance per dollar of rent above the threshold. |
| `assistance_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Renters with incomes in this bottom share of the region's households are eligible (Rent Assistance goes with income support and Family Tax Benefit above its base rate). |
| `assistance_take_up` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Share of eligible renters receiving it. |
| `deposit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Deposit as a share of the price. |
| `income` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1900 | Weekly household income when `income` isn't connected (Greater Melbourne median 2021: $1,901). ($/wk) |
| `income_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Income growth a year when `income_index` isn't connected. (1/yr) |
| `income_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.75 | Spread of household incomes within a zone (standard deviation of log income; ABS Survey of Income and Housing: about 0.7–0.8). |
| `interest_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Mortgage rate when `interest_rate` isn't connected. (1/yr) |
| `lower_rent_ratio` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Rent lower-income renters pay ÷ the median rent, for the 30/40 rule (1: the median). ABS Housing Occupancy and Costs 2019–20, table 3.1: lower-income households renting privately paid a mean $353 a week against $415 for all private renters (0.85). |
| `lower_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Share of the region's households counted as lower-income (the 30/40 rule's 40%). |
| `rent` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 450 | Weekly rent when `rent` isn't connected (Greater Melbourne median 2021: $390). ($/wk) |
| `rent_assistance` | see the app | Commonwealth Rent Assistance, $ a fortnight: 'DATE: maximum threshold' a line, log-linear between lines (two lines a day apart make a step), indexed at `assistance_indexation` beyond them. Singles without children, from the Department of Social Services' rates. |
| `rent_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Spread of lower-income renters' rents around theirs (the standard deviation of log rent, independent of income), for the 30/40 rule: 0, all pay it, so everyone below the income it needs is in stress and the share saturates near 1 when that income is above most lower-income renters'; more, some pay less and some more. With `lower_rent_ratio`, calibrate it to a measured share in stress. |
| `renter_income_ratio` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Renters' median income ÷ all households' (Census 2021, Greater Melbourne: about 0.8). |
| `saving_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Share of income saved towards a deposit. |
| `start` |  | The date the run starts (time 0), YYYY-MM-DD, YYYY-MM, YYYY or a decimal year, if not the run's (Run settings). Empty: the run's. |
| `term` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Loan term. (yr) |
| `threshold` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Share of income above which housing costs count as stress (the 30% rule). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
