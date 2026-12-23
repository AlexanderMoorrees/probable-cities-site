---
title: "Credit"
description: "Mortgage rates from the cash rate, what buyers can borrow when assessed at the rate plus a buffer, the share of buyers who can't borrow enough for the median dwelling, years to save a deposit, and…"
editUrl: false
---

`finance/credit`

Mortgage rates from the cash rate, what buyers can borrow when assessed at the rate plus a buffer, the share of buyers who can't borrow enough for the median dwelling, years to save a deposit, and whether a limit on high debt-to-income lending binds. The default buffer and threshold are APRA's and the first home buyers' schemes Australia's by date: leave `deposit_scheme` and `shared_equity` empty for anywhere else.

## How it works

Lending rates from the cash rate (owner-occupiers 1.9 points over it, investors 2.3) or a lending rate series. Borrowers are assessed at the rate plus a 3-point buffer; capacity is the loan whose repayments take 40% of gross income (about six times income at 2021's rates, four at November 2026's). With buyers' incomes log-normal (spread 0.5) around the median buyer's: the share who can't borrow what the median dwelling needs after a 20% deposit, years to save the deposit (saving 15% of income), and the share at or above six times income against the limit on such lending (`dti_limit`, 1 by default; 0.2 from February 2026), capping the capacity the market sees where it binds. **First home buyers' schemes**, dated from `start`: a deposit scheme (`deposit_scheme`: the deposit, Melbourne's price cap and the share of first home buyers below it using it, from the First Home Loan Deposit Scheme of 2020 to the 5% Deposit Scheme of October 2025) and shared equity (`shared_equity`: Help to Buy from December 2025). Each reaches its share of buyers of dwellings below its cap, prices log-normal around the median (`price_spread`); Credit's own measures mix first home buyers (`first_home_buyers`) with the rest, and `first_home` gives the schemes' terms now to Tenure and Housing stress, which apply them to each zone's price. `first_home_deposit`: first home buyers' average deposit on the median dwelling.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `cash_rate` | f64 on global | Cash rate a year (a Time series of the central bank's: the RBA's cash rate, the Bank of England's Bank Rate, × 0.01). |
| `lending_rate` | f64 on global | Owner-occupiers' lending rate a year, when given directly (unconnected: the cash rate + `owner_spread`). |
| `price_index` | f64 on global | Dwelling price index (from Housing market): the median price is `price` × it. |
| `income_index` | f64 on global | Income index (wages, a Time series' index): buyers' income is `income` × it. |
| `buffer` | f64 on global | Serviceability buffer over the lending rate (a policy control can change it). |
| `dti_limit` | f64 on global | Most of new lending allowed at or above the debt-to-income threshold (1: no limit). |

## Outputs

| Port | Carries | |
|---|---|---|
| `mortgage_rate` | f64 on global | Owner-occupiers' lending rate a year. |
| `investor_rate` | f64 on global | Investors' lending rate a year. |
| `assessment_rate` | f64 on global | Rate borrowers are assessed at. |
| `borrowing_capacity` | f64 on global | What the median buyer can borrow, $. |
| `borrowing_index` | f64 on global | Borrowing capacity per dollar of income, ÷ its value at the start, capped where the debt-to-income limit binds (feeds Housing market's `borrowing`). |
| `capacity_multiple` | f64 on global | Borrowing capacity ÷ gross annual income. |
| `constrained_share` | f64 on global | Share of buyers who can't borrow what the median dwelling needs after the deposit. |
| `high_dti_share` | f64 on global | Share of buyers who would borrow at or above the debt-to-income threshold. |
| `dti_binding` | f64 on global | 1 when that share exceeds the limit, else 0. |
| `deposit_years` | f64 on global | Years for the median buyer to save the deposit on the median dwelling. |
| `first_home` | \[f64; 8\] on global | The first home buyer schemes now, for Tenure and Housing stress: the deposit scheme's deposit, price cap and share of buyers below the cap using it; shared equity's deposit, equity share, cap and share; the price spread. NaN: not in force. |
| `first_home_deposit` | f64 on global | First home buyers' average deposit on the median dwelling, as a share of the price, with the schemes. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `buffer` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Serviceability buffer (APRA: 3 points since October 2021). (1/yr) |
| `cash_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.036 | Cash rate when `cash_rate` isn't connected. (1/yr) |
| `deposit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Deposit as a share of the price, for buyers outside the first home buyer schemes (`deposit_scheme` and `shared_equity` give theirs). |
| `deposit_scheme` | see the app | First home buyers' deposit scheme, one period a line: 'DATE: deposit cap share' (the deposit, the price cap, and the share of first home buyers below the cap who use it), or 'DATE: none'. Empty: none. Melbourne's, from 2020. |
| `dti_limit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Most of new lending at or above the threshold when `dti_limit` isn't connected (1: none; APRA from February 2026). |
| `dti_threshold` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6 | Debt-to-income ratio counted as high (APRA: 6). |
| `first_home_buyers` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.35 | First home buyers' share of owner-occupier buyers, for the regional measures (ABS Lending Indicators, 2025–26: just over a third). |
| `income` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2500 | Median weekly gross income of buying households at the start. ($/wk) |
| `income_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Spread of buyers' incomes (standard deviation of log income). |
| `investor_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.023 | Investors' new variable rate over the cash rate. (1/yr) |
| `owner_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.019 | Owner-occupiers' new variable rate over the cash rate (November 2026: about 6.75% at a 4.85% cash rate). (1/yr) |
| `price` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 900000 | Median dwelling price at the start (Greater Melbourne 2021: about $900,000 for houses, $600,000 for units). ($) |
| `price_spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.35 | Spread of log prices around a median (zone or region), for the share of dwellings below a scheme's cap. |
| `repayment_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Share of gross income assessed repayments may take (with tax and living expenses, lenders' calculators come to about 0.35–0.45). |
| `saving_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Share of income a buyer saves towards a deposit. |
| `shared_equity` | `2025-12-05: 2% 30% 950000 8%` | Shared equity for first home buyers, one period a line: 'DATE: deposit equity cap share' (the buyer's deposit, the government's share of the price, the cap, and the share of buyers below it reached), or 'DATE: none'. Empty: none. Help to Buy in Melbourne. |
| `start` |  | The date the run starts (time 0), YYYY-MM-DD, YYYY-MM, YYYY or a decimal year, if not the run's (Run settings). Empty: the run's. |
| `term` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Loan term. (yr) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
