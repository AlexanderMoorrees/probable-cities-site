---
title: "Housing market (regional)"
description: "A region's housing prices, rents, rental vacancy and construction responding to interest rates, incomes, population and supply, with feedback between them (after the RBA's model of the Australian…"
editUrl: false
---

`market/regional`

A region's housing prices, rents, rental vacancy and construction responding to interest rates, incomes, population and supply, with feedback between them (after the RBA's model of the Australian housing market, Saunders and Tulip 2019). Runs in quarters; feed its price and rent indexes to Prices (hedonic) to spread them over zones.

## How it works

After Saunders and Tulip's model of the Australian housing market [RDP 2019-01], in quarters at any time step. Households form as adults grow (÷ adults per dwelling, its trailing five-year mean); approvals of houses and higher-density dwellings respond to real rates and prices and correct towards a fixed ratio to adults; completions follow at the paper's lags (`house_lags`, `unit_lags`: shares completed in each later quarter), less 8% demolitions; rental vacancy rises with completions beyond household formation and returns towards 2.4% (0.15 of the gap a quarter); real rents grow 0.9% a year at that vacancy, 0.4 points slower per point of vacancy above it at once (1.4 in the long run), with momentum 0.72 and a response to income growth, and optionally to last quarter's change in vacancy (`rent_vacancy_change`, for market rents that answer faster than CPI rents); real prices move with momentum 0.74, fall 1.4% the quarter after a point rise in the real rate, and close 2.3% a quarter of the gap between last quarter's rental yield and user cost (no regressor from the current quarter, as the paper). The user cost is the expected real mortgage rate (remembering past rates, half-life 3 years) plus running costs, depreciation, transaction costs and a risk premium, less expected real growth (2.5%). Recent arrivals from overseas may rent beyond the average household until they settle (`migrant_renting`, 0 by default; `migrant_settling`, a half-life), so a surge or a reversal of net overseas migration moves vacancy more than the stock's balance does, while a steady flow leaves it. Inputs: the mortgage rate (from Credit), inflation, income growth, adult growth, unemployment, borrowing capacity (with `price_credit`), a user cost adjustment, net overseas migration, and households and completions from other models when connected.

With the calibration's observation error and discrepancy, the posterior covers prices in 92% of the quarters, rents in 99% and vacancy in 99%, and every quarter held out for prices and rents, beating a random walk with drift on both.

Supply in the market: approvals' coefficients are parameters (`house_approvals_correction` … `unit_approvals_price`), approvals respond to real construction costs when `construction_cost` is connected (`house_approvals_cost`, `unit_approvals_cost`, 0 by default), and `house_approvals_year`, `unit_approvals_year` and `completions_year` report the last four quarters.

In projections: On the generated city the long-run mortgage rate takes 0.77 of the 2041 mean price's variance (Sobol total index), where the 0.2 graph's interest rate took none. `migration_before` starts the arrivals still settling when a projection begins after a surge or a reversal.

**Adjustments and a counterfactual**: `user_cost_adjustment` adds to the user cost and `approvals_adjustment` to the log of approvals' long-run level (both from Investors' returns; what they are at the start is part of the starting balance). Given `counterfactual_user_cost_adjustment` or `counterfactual_approvals_adjustment`, the market also runs a counterfactual with those instead (an unconnected one is the actual's), the same drivers, coefficients and shocks: `counterfactual_price_index`, `counterfactual_rent_index`, `counterfactual_vacancy`, `counterfactual_dwellings`, and the effects `price_effect`, `rent_effect` (÷ the counterfactual's − 1) and `dwellings_effect`. `withdrawn` (from Short stays) is the dwellings off the long-term market now; its change since the last update acts on vacancy as completions do, the opposite way (what it is at the start is part of the starting balance), in the counterfactual too.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `mortgage_rate` | f64 on global | Nominal mortgage rate a year (from Credit, or a Time series). |
| `inflation` | f64 on global | CPI inflation a year (a Time series' growth). |
| `income_growth` | f64 on global | Nominal growth a year of income per adult (wages, a Time series' growth). |
| `adult_growth` | f64 on global | Growth a year of the adult population (a Time series' growth, or a population model). |
| `unemployment` | f64 on global | Unemployment rate (a Time series); only its changes matter. |
| `borrowing` | f64 on global | Borrowing capacity (any index, from Credit); only its changes matter, through `price_credit`. |
| `user_cost_adjustment` | f64 on global | Added to the user cost a year (from tax settings and investors). |
| `approvals_adjustment` | f64 on global | Added to the log of approvals' long-run level (from Investors' returns: their demand for new dwellings). |
| `withdrawn` | f64 on global | Dwellings off the long-term market now (from Short stays: let short term or held vacant); their change acts on vacancy as completions would. Unconnected: none. |
| `counterfactual_user_cost_adjustment` | f64 on global | The user cost adjustment of a counterfactual (from Investors' returns: without the 2026 changes). Connected: the market also runs the counterfactual, with the same drivers and shocks. |
| `counterfactual_approvals_adjustment` | f64 on global | The approvals adjustment of the counterfactual. With only one of the two connected, the other is the actual's. |
| `households` | f64 on global | Households now, when another model forms them (unconnected: adults ÷ adults per dwelling). |
| `completions` | f64 on global | Dwellings completed this step, when development models supply them (unconnected: the market's own approvals). |
| `migration` | f64 on global | Net overseas migration, persons a year (a Time series of the ABS's components of population change, or the ONS's long-term international migration), for `migrant_renting` (unconnected: no term). |
| `construction_cost` | f64 on global | Construction costs, any nominal index (a Time series of the ABS's house construction output prices, or the US Census Bureau's construction price index), for approvals' response to them (unconnected: no term). |

## Outputs

| Port | Carries | |
|---|---|---|
| `price_index` | f64 on global | Nominal dwelling price index (1 at the start). |
| `rent_index` | f64 on global | Nominal rent index (1 at the start). |
| `real_price_index` | f64 on global | Real (CPI-deflated) dwelling price index. |
| `real_rent_index` | f64 on global | Real rent index. |
| `price_growth` | f64 on global | Nominal price growth a year over the step. |
| `rent_growth` | f64 on global | Nominal rent growth a year over the step. |
| `vacancy` | f64 on global | Rental vacancy rate. |
| `user_cost` | f64 on global | User cost of owning a dwelling a year, as a share of its value. |
| `gross_yield` | f64 on global | Annual rent ÷ price. |
| `approvals` | f64 on global | Dwellings approved this step. |
| `completed` | f64 on global | Dwellings completed this step. |
| `dwellings` | f64 on global | Dwellings. |
| `households` | f64 on global | Households (underlying demand). |
| `house_approvals_year` | f64 on global | Houses approved in the last four quarters. |
| `unit_approvals_year` | f64 on global | Higher-density dwellings approved in the last four quarters. |
| `completions_year` | f64 on global | Dwellings completed in the last four quarters. |
| `real_price_growth` | f64 on global | Real price growth a year over the last four quarters (for developers' expected growth: Supply pipeline's `expected_growth`). |
| `counterfactual_price_index` | f64 on global | The price index in the counterfactual (NaN without one). |
| `counterfactual_rent_index` | f64 on global | The rent index in the counterfactual. |
| `counterfactual_vacancy` | f64 on global | Vacancy in the counterfactual. |
| `counterfactual_dwellings` | f64 on global | Dwellings in the counterfactual. |
| `price_effect` | f64 on global | Prices ÷ the counterfactual's − 1: the adjustments' effect. |
| `rent_effect` | f64 on global | Rents ÷ the counterfactual's − 1. |
| `dwellings_effect` | f64 on global | Dwellings − the counterfactual's. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `adult_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.017 | Adult population growth when `adult_growth` isn't connected (Greater Melbourne 2011–2019: about 2%). (1/yr) |
| `adults_per_dwelling` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2.1 | Adults (15 and over) per dwelling at the start (Greater Melbourne 2021: about 2.1). |
| `balance_ratio` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Yield ÷ user cost when prices are in balance. 0 takes the start as in balance. |
| `demolitions` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Demolitions as a share of completions (8%). |
| `depreciation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.015 | Depreciation as a share of value (judgement). (1/yr) |
| `dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2000000 | Dwellings at the start (Greater Melbourne, Census 2021: about 2.0 million private dwellings). |
| `excess_to_vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Rise in the vacancy rate per excess dwelling as a share of the stock (29% of extra dwellings rented, ÷ a rental share of 29%). |
| `expected_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.025 | Expected real capital growth (Saunders and Tulip: the post-1955 mean, about 2.5%). (1/yr) |
| `expected_inflation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.025 | Inflation expected over a loan, making the mortgage rate real (the RBA's target, 2.5%). (1/yr) |
| `extrapolation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Weight of the last year's real price growth in expected growth (0: the constant above). |
| `gross_yield` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.032 | Annual rent ÷ price at the start (Melbourne 2021: about 3%). (1/yr) |
| `house_approvals` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.011 | Houses approved a year at the start, as a share of the stock (Victoria 2011–2021: about 1.1%). (1/yr) |
| `house_approvals_correction` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.1 | Houses' approvals: share of their gap from the long-run share of adults closed a quarter (Saunders and Tulip: −0.10). (per qtr) |
| `house_approvals_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Houses' approvals: log change per log change of real construction costs over two quarters (0: none, the paper's model). |
| `house_approvals_momentum` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.19 | Houses' approvals: weight of their change over the last two quarters (0.19). |
| `house_approvals_price` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | Houses' approvals: log change per log change of real prices over two quarters (0.70). |
| `house_approvals_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.062 | Houses' approvals: log change per point of the real mortgage rate's change over five quarters (−0.062). |
| `house_lags` | `0.05, 0.25, 0.30, 0.23, 0.07, 0.03, 0.02` | Share of a quarter's approved detached houses completed in each later quarter, separated by commas, up to ten (default: Australia, Saunders and Tulip: 83% within a year, 95% in all). |
| `income_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.035 | Income growth when `income_growth` isn't connected. (1/yr) |
| `inflation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.025 | Inflation when `inflation` isn't connected. (1/yr) |
| `migrant_adult_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Adults among net overseas migrants (about 85%). |
| `migrant_renting` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Rental demand of recent arrivals from overseas beyond the average household's: (their renting share − the stock's) ÷ the stock's (0: none, the paper's model; about 1.8 if 85% rent against 30%). |
| `migrant_settling` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | Half-life of arrivals' settling into the average tenure, or leaving (judgement). (yr) |
| `migration_before` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Net overseas migration a year before the start, setting how many recent arrivals are still settling then (0: as many as the first quarter's pace keeps; set it when the start follows a surge or a reversal, as in 2021). (1/yr) |
| `mortgage_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.06 | Mortgage rate when `mortgage_rate` isn't connected. (1/yr) |
| `natural_vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.024 | Vacancy at which real rents grow at `rent_growth` (Saunders and Tulip: 2.4%). |
| `price_correction` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.023 | Share of the gap between the rental yield and the user cost (both last quarter's) closed a quarter (0.023). (per qtr) |
| `price_credit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Rise in log real prices the quarter after a unit rise in log borrowing capacity (0: the paper's model). |
| `price_momentum` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.74 | Weight of last quarter's real price change (0.74). |
| `price_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.014 | Fall in log real prices the quarter after a point rise in the real mortgage rate (0.014). |
| `price_volatility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Standard deviation of a year's surprises in real prices (0: none). (1/yr) |
| `rate_memory` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Half-life of the real rate buyers expect: they weigh past rates as well as today's (0: today's only, the paper's form; judgement). (yr) |
| `rent_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.009 | Real rent growth at natural vacancy (Saunders and Tulip: 0.9%). (1/yr) |
| `rent_income` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.085 | Rise in real rent growth per point of real income growth above trend (0.085). |
| `rent_momentum` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.72 | Weight of last quarter's rent growth (Saunders and Tulip: 0.72). |
| `rent_vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Fall in annual real rent growth per point of vacancy above natural (0.4 at once, 1.4 in the long run). |
| `rent_vacancy_change` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Fall in real rent growth a year per point rise in vacancy over the last quarter, beyond the level's effect (0: none; the paper's initial response is about 2 points against the level's 0.4). |
| `rent_volatility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Standard deviation of a year's surprises in real rents. (1/yr) |
| `risk_premium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.015 | Risk premium in the user cost (0: the paper's form; judgement). (1/yr) |
| `running_costs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.01 | Rates, insurance and maintenance as a share of value (judgement). (1/yr) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `transaction_costs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.005 | Transfer duty and fees spread over a holding, as a share of value (judgement). (1/yr) |
| `trend_income_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.01 | Trend real income growth per adult. (1/yr) |
| `unemployment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Unemployment rate when `unemployment` isn't connected. |
| `unemployment_effect` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Rise in vacancy per point rise in unemployment (judgement). |
| `unit_approvals` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.009 | Higher-density dwellings approved a year at the start, as a share of the stock (about 0.9%). (1/yr) |
| `unit_approvals_correction` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.21 | Higher density's (−0.21). (per qtr) |
| `unit_approvals_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Higher density's (0). |
| `unit_approvals_momentum` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.6 | Higher density's (−0.60). |
| `unit_approvals_price` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Higher density's (3.0). |
| `unit_approvals_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.11 | Higher density's (−0.11). |
| `unit_lags` | see the app | The same for higher-density dwellings (default: 61% within a year, 85% in all). |
| `vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.024 | Rental vacancy rate at the start. |
| `vacancy_reversion` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Share of vacancy's gap from natural that closes a quarter (0.15 from Saunders and Tulip's benchmarks). (per qtr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
