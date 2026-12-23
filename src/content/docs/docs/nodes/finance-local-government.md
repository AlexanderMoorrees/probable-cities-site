---
title: "Council budgets"
description: "Councils' budgets by row: services by the per capita multiplier or the service standard method, following people and prices; depreciation from the assets model; rates on assessments moving at a cap…"
editUrl: false
---

`finance/local_government`

Councils' budgets by row: services by the per capita multiplier or the service standard method, following people and prices; depreciation from the assets model; rates on assessments moving at a cap or by what balances the budget; fees, grants and development contributions (cash by new dwelling, assets gifted); capital from the assets model and other models' capital accounts; cash, borrowing within a limit, and the ratios auditors of councils report.

## How it works

A budget a row: services by the per capita multiplier (a profile's or the start's spending a person) or the service standard (`staff_per_1000` × `cost_per_staff` ÷ (1 − `non_staff_share`)), following `price_index` and `cost_growth`; depreciation (the assets model's, or the start's a person); interest on borrowings. Rates and charges on assessments, the average rate moving at `rate_cap` (or `rate_growth`) plus `charges_above_cap`, or by what balances the budget (`rate_rule` = balance, at `target_result`, within the cap). Fees and grants a person; contributions by new dwelling (`levy_greenfield`, `levy_infill`) and gifts. Capital from the assets model's rows (`capital`) and other models' capital accounts (`account_1` …). Cash, borrowing (`min_cash`, `max_debt`, `interest_rate`, `loan_years`). Profiles: `finance/profiles.ron` or `file.ron#name`.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Rows: councils (or zones with budgets of their own). |
| `global` | global layer | Run-wide values. |
| `population` | f64 on zones | People (from population). |
| `dwellings` | f64 on zones | Dwellings (from development): new ones pay contributions and bring assessments. Unwired: growth in assessments ÷ `assessments_per_dwelling`. |
| `assessments` | f64 on zones | Rateable assessments. Unwired: dwellings × `assessments_per_dwelling`, or people × `assessments_per_person`. |
| `greenfield_share` | f64 on zones | Share of new dwellings on greenfield land. |
| `valuation` | f64 on zones | Rateable valuation, $ (for the rate in the dollar). |
| `rates_start` | f64 on zones | Rates and charges at the start, $ a year. Unwired: the region's rate an assessment (the profile's rates a person × the region's people ÷ its assessments). |
| `services_start` | f64 on zones | Services at the start, $ a year (spread over functions as the profile's). Unwired: the profile's a person. |
| `fees_start` | f64 on zones | Fees at the start, $ a year. Unwired: the profile's a person. |
| `grants_start` | f64 on zones | Operating grants at the start, $ a year. Unwired: the profile's a person. |
| `capital_grants_start` | f64 on zones | Capital grants at the start, $ a year. Unwired: the profile's a person. |
| `depreciation` | f64 on zones | Depreciation, $ a year (the assets model's). Unwired: the start's a person (`depreciation_start` ÷ people, or `depreciation_per_person`) × people × the price index. |
| `depreciation_start` | f64 on zones | Depreciation at the start, $ a year, when `depreciation` isn't wired. |
| `capital` | f64 on zones | Capital spent, $ a year (the assets model's `council_capital`; wire its rows here, not its `capital` account). |
| `gifted` | f64 on zones | Assets gifted by developers, $ a year (the assets model's `gifted`). |
| `cash_start` | f64 on zones | Cash at the start, $. Unwired: `min_cash` × a year's spending. |
| `debt_start` | f64 on zones | Borrowings at the start, $. |
| `rate_cap` | f64 on global | Rate cap: the most average rates may rise in a year (0.03 for 3%; a series). Unwired or not a number: no cap. |
| `price_index` | f64 on global | Prices relative to the start (a series): costs, fees and grants a person follow it. |
| `cost_growth` | f64 on global | Real growth a year in services' cost a person. |
| `charges_above_cap` | f64 on global | Growth a year in rates and charges beyond the cap or `rate_growth`: service charges (waste) a cap doesn't limit. |

## Outputs

| Port | Carries | |
|---|---|---|
| `rates` | f64 on zones | Rates and charges, $ a year. |
| `rates_total` | f64 on global | Rates and charges, $ a year. All rows. |
| `rate_per_assessment` | f64 on zones | Average rates and charges an assessment, $ a year. |
| `rate_in_dollar` | f64 on zones | Rates ÷ the rateable valuation (when `valuation` is wired). |
| `fees` | f64 on zones | Fees and charges other than rates, $ a year. |
| `fees_total` | f64 on global | Fees and charges other than rates, $ a year. All rows. |
| `grants` | f64 on zones | Operating grants, $ a year. |
| `grants_total` | f64 on global | Operating grants, $ a year. All rows. |
| `capital_grants` | f64 on zones | Capital grants, $ a year. |
| `capital_grants_total` | f64 on global | Capital grants, $ a year. All rows. |
| `contributions` | f64 on zones | Development contributions in cash, $ a year. |
| `contributions_total` | f64 on global | Development contributions in cash, $ a year. All rows. |
| `gifted` | f64 on zones | Development contributions as assets gifted, $ a year. |
| `gifted_total` | f64 on global | Development contributions as assets gifted, $ a year. All rows. |
| `total_revenue` | f64 on zones | Revenue: all of the above, $ a year. |
| `total_revenue_total` | f64 on global | Revenue: all of the above, $ a year. All rows. |
| `services` | f64 on zones | Spending on services (staff, materials and other, not depreciation or interest), $ a year. |
| `services_total` | f64 on global | Spending on services (staff, materials and other, not depreciation or interest), $ a year. All rows. |
| `depreciation` | f64 on zones | Depreciation, $ a year. |
| `depreciation_total` | f64 on global | Depreciation, $ a year. All rows. |
| `interest` | f64 on zones | Interest on borrowings, $ a year. |
| `interest_total` | f64 on global | Interest on borrowings, $ a year. All rows. |
| `expenses` | f64 on zones | Expenses: services, depreciation and interest, $ a year. |
| `expenses_total` | f64 on global | Expenses: services, depreciation and interest, $ a year. All rows. |
| `net_result` | f64 on zones | Revenue less expenses, $ a year. |
| `net_result_total` | f64 on global | Revenue less expenses, $ a year. All rows. |
| `underlying_result` | f64 on zones | Adjusted underlying result: rates, fees and operating grants less expenses, $ a year. |
| `underlying_result_total` | f64 on global | Adjusted underlying result: rates, fees and operating grants less expenses, $ a year. All rows. |
| `capital` | f64 on zones | Capital spent (renewal, new assets, capital works), $ a year. |
| `capital_total` | f64 on global | Capital spent (renewal, new assets, capital works), $ a year. All rows. |
| `cash` | f64 on zones | Cash and investments, $. |
| `cash_total` | f64 on global | Cash and investments, $. All rows. |
| `debt` | f64 on zones | Borrowings, $. |
| `debt_total` | f64 on global | Borrowings, $. All rows. |
| `shortfall` | f64 on zones | Cash below nothing, where borrowing couldn't cover it, $. |
| `shortfall_total` | f64 on global | Cash below nothing, where borrowing couldn't cover it, $. All rows. |
| `rates_per_person` | f64 on zones | Rates and charges a person, $ a year. |
| `spending_per_person` | f64 on zones | Expenses a person, $ a year. |
| `services_per_person` | f64 on zones | Services a person, $ a year. |
| `indebtedness` | f64 on zones | Borrowings ÷ own-source revenue (rates and fees). |
| `underlying_ratio` | f64 on zones | Adjusted underlying result ÷ underlying revenue. |
| `staff` | f64 on zones | Staff, full-time equivalent (the service standard method). |
| `staff_total` | f64 on global | Staff, full-time equivalent (the service standard method). All rows. |
| `assessments` | f64 on zones | Rateable assessments. |
| `assessments_total` | f64 on global | Rateable assessments. All rows. |
| `public` | f64 on global | The public purse: money spent from it less money collected, in the graph's currency. |
| `operating` | f64 on global | Operating costs, in the graph's currency. |
| `revenue` | f64 on global | Money collected (less what has gone to the public purse), in the graph's currency. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `accounts` | 0 | How many other models' capital accounts are wired (`account_1` on): their spending is shared among rows by people. |
| `assessments_per_dwelling` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.093 | Rateable assessments a dwelling (residential and the rest). |
| `assessments_per_person` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.455 | Rateable assessments a person, when neither assessments nor dwellings are wired. |
| `charges_above_cap` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Growth a year in rates and charges beyond the cap when `charges_above_cap` isn't wired. |
| `cost_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Real growth a year in services' cost a person when `cost_growth` isn't wired. |
| `cost_per_staff` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 120000 | The service standard: a year's cost of a staff member, at the start's prices. ($) |
| `depreciation_per_person` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 255 | Depreciation a person when `depreciation` isn't wired, at the start's prices. ($) |
| `function` | `01 general public services` | What the money is for, by COFOG division (for public finance). One of `01 general public services`, `02 defence`, `03 public order and safety`, `04 economic affairs`, `05 environmental protection`, `06 housing and community amenities`, `07 health`, `08 recreation, culture and religion`, `09 education`, `10 social protection`. |
| `greenfield_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Share of new dwellings on greenfield land when `greenfield_share` isn't wired. |
| `interest_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Interest a year on borrowings. |
| `levy_greenfield` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15000 | Development contributions in cash a greenfield dwelling, at the start's prices. ($) |
| `levy_infill` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6000 | Development contributions in cash an infill dwelling, at the start's prices. ($) |
| `loan_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Years loans are repaid over (level payments). (yr) |
| `marginal_infill` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Share of the average cost a person that people added in infill bring (below 1: spare capacity). |
| `max_debt` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | The most borrowings, as a share of own-source revenue (rates and fees). |
| `method` | `per_capita` | How services are costed: the per capita multiplier (the profile's or the start's spending a person) or the service standard (staff per 1,000 people). One of `per_capita`, `service_standard`. |
| `min_cash` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | Cash kept, as a share of a year's cash spending; below it the council borrows. |
| `non_staff_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.49 | The service standard: share of services' cost not staff (materials, contracts, other). |
| `profile` | `vic_metro` | Budget profile a person when the start's own figures aren't wired: built in (finance/profiles.ron: vic\_metro, vic\_interface, sng\_high\_income\_unitary) or 'file.ron#name'. |
| `rate_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.035 | Growth a year in average rates where there is no cap and the rule is `cap` (`charges_above_cap` is added to it). |
| `rate_rule` | `cap` | How average rates move: at the cap (`rate_growth` without one), or by what balances the budget (within the cap). One of `cap`, `balance`. |
| `staff_per_1000` |  | The service standard: staff per 1,000 people by function (`function rate; …`). |
| `target_result` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The `balance` rule's adjusted underlying result ÷ underlying revenue. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
