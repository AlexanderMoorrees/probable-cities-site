---
title: "Investors' returns (Australian tax)"
description: "Investors' after-tax returns under Australia's tax rules on a dwelling bought now, established or new, under the rules for its purchase date (negative gearing, the capital gains discount or…"
editUrl: false
---

`investors/au_returns`

Investors' after-tax returns under Australia's tax rules on a dwelling bought now, established or new, under the rules for its purchase date (negative gearing, the capital gains discount or indexation with a minimum rate), with land tax, duty and income tax from dated schedules; the investors' share of purchases from the return against a required return; holdings by the rules they were bought under; and, for the market's user cost, how the tax settings have moved investors' break-even yield since the start.

## How it works

Investors' after-tax return on equity, a year, on a dwelling bought now, established or new, under the rules for its purchase date: the gross yield (`rent` × 52 ÷ `price`, each scaled by the market's indexes) less `vacancy_allowance`, `running_costs`, the marginal land tax on adding the dwelling's site value (`site_share`) to a holding of `holding` dwellings, duty spread over `holding_years`, interest at the investor rate on `lvr` of the price; income tax at the marginal rate on `investor_income` (plus `medicare`) on the net rental income after `depreciation` (`new_depreciation` for new builds), a loss refunded at that rate while it can be negatively geared and at `carry_value` of it where it is only carried forward; and expected growth (`expected_growth` real plus `inflation`) after capital gains tax on sale after the holding: gains accrued before `cgt_from` at the `cgt_discount`, after it indexed and taxed at least at `cgt_min_rate`, new builds' first buyer taking the cheaper. Established dwellings bought from `ng_cutoff` (12 May 2026) can be negatively geared only until `ng_from` (1 July 2027). A purchase decided before the changes were `announced` (12 May 2026) expects the old rules throughout, so nothing moves before then. Land tax, duty and income tax are dated schedules (`land_tax`, `duty`, `income_tax`: Victoria's and the ATO's by default). Outputs: each kind's return and break-even yield (where the return is the required one, the alternative's after-tax yield plus `premium`), the investors' share of purchases (a logistic through `share` at the start, moving with the return's gap at `elasticity`, times `limit` for macroprudential caps), holdings by the rules they were bought under (`vintages`: held at the announcement, established bought until the change, established bought since, new builds; each class sold at `turnover`, continuously, and a step's purchases entering the classes of their dates within it), the marginal tax rate and land tax rate, and `user_cost_adjustment` for Housing market: the share × the change in the break-even yield from the start's tax settings, with everything else as now. The share also falls as owner-occupiers can borrow more (`owner_capacity`, from Credit's `borrowing_index`, or its `capacity_multiple` before the debt-to-income limit, which binds investors too, at `owner_elasticity`), and expected growth can lean on recent real growth (`extrapolation`, averaged with half-life `growth_memory`). New builds' share of investors' purchases (`new_share` at the start) follows new builds' return over established dwellings' at `new_elasticity`; investors' purchases of new dwellings against the start's (`new_build_demand`) give `approvals_adjustment` for the market, ln(1 + `new_build_investors` × `new_supply_response` × (demand − 1)). `counterfactual_share`, `counterfactual_user_cost_adjustment` and `counterfactual_approvals_adjustment` are the same without the 2026 changes, for the market's counterfactual. A step's purchases are decided through it (its inputs are the step's means): at the step's middle, or at the middles of its parts before and after the announcement when that falls inside it.

**The 2026 changes to 2041** (`examples/melbourne_tax_2041.ron`, needs Housing Data group ① and both calibrations): Victoria's market from mid-2021 with its own supply, the investors' posterior and Short stays; the market's counterfactual without the changes gives their effects on rents, prices and dwellings in every replication, and the graph's experiment *Scenario discovery* finds when they raise rents.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | The run-wide layer. |
| `price_index` | f64 on global | Dwelling prices ÷ at the start (from the market). |
| `rent_index` | f64 on global | Rents ÷ at the start (from the market). |
| `investor_rate` | f64 on global | Investors' lending rate a year (from Credit). |
| `alternative_rate` | f64 on global | The yield of the alternative investment a year (a cash rate or bond yield series). |
| `inflation` | f64 on global | Expected inflation a year. |
| `expected_growth` | f64 on global | Expected real growth in dwelling prices a year. |
| `limit` | f64 on global | Macroprudential limits on investor lending, as a multiple of the investors' share (1: none; APRA's caps as controls). |
| `owner_capacity` | f64 on global | Owner-occupiers' borrowing capacity (Credit's `borrowing_index`, or its `capacity_multiple` before the debt-to-income limit, which binds investors too), against the start's: the more they can borrow, the smaller investors' share of purchases. Unconnected: no effect. |

## Outputs

| Port | Carries | |
|---|---|---|
| `return_established` | f64 on global | After-tax return on equity a year, an established dwelling bought now. |
| `return_new` | f64 on global | The same for a new build. |
| `required_return` | f64 on global | The after-tax return investors require on equity. |
| `breakeven_established` | f64 on global | Gross yield at which an established dwelling bought now earns the required return. |
| `breakeven_new` | f64 on global | The same for a new build. |
| `investor_share` | f64 on global | Investors' share of purchases. |
| `user_cost_adjustment` | f64 on global | Investors' share × the change in their break-even yield from the start's tax settings, holding the rest as now (for Housing market's `user_cost_adjustment`). |
| `vintages` | \[f64; 4\] on global | Investors' holdings by the rules they were bought under: held at the announcement, established bought until the change, established bought since, new builds (shares). A run starts with everything in the first (for a start after the announcement: held at the start). |
| `new_share` | f64 on global | New builds' share of investors' purchases now. |
| `new_build_demand` | f64 on global | Investors' purchases of new dwellings ÷ at the start (their share of purchases × new builds' share of theirs). |
| `approvals_adjustment` | f64 on global | The change in the log of approvals' long-run level from investors' demand for new dwellings: ln(1 + `new_build_investors` × `new_supply_response` × (new\_build\_demand − 1)) (for Housing market's `approvals_adjustment`). |
| `counterfactual_share` | f64 on global | Investors' share of purchases without the 2026 changes (`ng_cutoff`, `ng_from` and `cgt_from` never), the rest as now. |
| `counterfactual_user_cost_adjustment` | f64 on global | `user_cost_adjustment` without the 2026 changes (for Housing market's counterfactual). |
| `counterfactual_approvals_adjustment` | f64 on global | `approvals_adjustment` without the 2026 changes (for Housing market's counterfactual). |
| `marginal_tax_rate` | f64 on global | The investor's marginal income tax rate, Medicare levy included. |
| `land_tax_rate` | f64 on global | Land tax on adding a dwelling to a typical holding, as a share of its value a year. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `alternative_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.045 | The alternative's yield when unconnected. (1/yr) |
| `announced` | `2026-05-12` | When the 2026 changes became known (the Budget, 12 May 2026): purchases decided before expect the old rules throughout, so nothing moves before it. |
| `carry_value` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of a quarantined loss's tax value recovered, deferred to later rental income and gains (judgement). |
| `cgt_discount` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The capital gains discount for assets held over a year (before `cgt_from`; new builds' first buyers may keep it). |
| `cgt_from` | `2027-07-01` | From when gains are indexed and taxed at least at `cgt_min_rate`; gains accrued before keep the discount. |
| `cgt_min_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | The minimum tax rate on real gains from `cgt_from`. |
| `depreciation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.008 | Depreciation deducted a year as a share of value, established dwellings. (1/yr) |
| `duty` | see the app | Transfer duty on the price (Victoria's general rates). |
| `elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Change in the log-odds of an investor purchase per unit of the return's gap from the start's (20: a point of return moves the share by about 5 points at 0.37). |
| `expected_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.015 | Expected real growth when unconnected. (1/yr) |
| `extrapolation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Weight of recent real price growth (an average with the half-life below) in expected growth; 0: `expected_growth` alone. |
| `growth_memory` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Half-life of the average of recent real price growth. (yr) |
| `holding` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Dwellings in a typical investor's holding with this one (land tax is progressive on the holding). |
| `holding_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Years held before selling (duty is spread over them; capital gains are taxed at their end). (yr) |
| `income_tax` | see the app | Income tax on taxable income (residents' rates by financial year). |
| `inflation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.025 | Expected inflation when unconnected. (1/yr) |
| `investor_income` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 150000 | The investor's taxable income from elsewhere (sets the marginal rate). ($/yr) |
| `investor_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.065 | Investors' lending rate when `investor_rate` isn't connected. (1/yr) |
| `land_tax` | see the app | Land tax on a holding's site value, one period a line as [`policy/schedule`](../../nodes/policy-schedule/) writes it (Victoria's general rates). |
| `lvr` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | The loan as a share of the price. |
| `medicare` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | The Medicare levy, added to the marginal rate. |
| `new_build_investors` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Investors' share of the buyers of new dwellings at the start, for approvals' response to their demand (Victoria's lending for new dwellings: 0.33–0.41 in 2023–2026). |
| `new_depreciation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.015 | The same for new builds (capital works and new plant). (1/yr) |
| `new_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 25 | Change in the log-odds of a new build among investors' purchases per unit of new builds' return over established dwellings', against the start's (25: new builds' share of Victoria's investor lending went from 0.21 to 0.32 from the March to the September quarter of 2026, as new builds kept negative gearing; 0: `new_share` throughout). |
| `new_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.22 | New builds' share of investors' purchases (Victoria's lending: 0.20–0.27 in 2019–2026). |
| `new_supply_response` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of investors' extra demand for new dwellings met by more building in the long run, the rest displacing other buyers of new dwellings (judgement: building is limited by land, approvals and the industry's capacity). |
| `ng_cutoff` | `2026-05-12` | Established dwellings bought from this date lose negative gearing from `ng_from` (the Budget at 7:30 pm on 2026-05-12, read as that day). A date far ahead: never. |
| `ng_from` | `2027-07-01` | From when those dwellings' losses offset only rental income and gains. |
| `owner_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Fall in the log-odds of an investor purchase per unit of the log of `owner_capacity` (judgement from Victoria's lending 2010–2025 until calibrated). |
| `premium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Investors' required return above the alternative's after-tax yield. (1/yr) |
| `price` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 800000 | The dwelling bought at the start (scaled by `price_index`). ($) |
| `rent` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 550 | Its rent a week at the start (scaled by `rent_index`). ($/wk) |
| `running_costs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.012 | Rates, insurance, maintenance and management as a share of value. (1/yr) |
| `share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.37 | Investors' share of purchases at the start (Victoria's share of new lending by value: about 0.37 in 2011, 0.33 in 2025). |
| `site_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Land's share of a dwelling's value (land tax is on site value). |
| `start` |  | The date the run starts (time 0), YYYY-MM-DD, YYYY-MM, YYYY or a decimal year, if not the run's (Run settings). Empty: the run's. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `turnover` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Investors' holdings sold a year (each class alike), replaced by purchases under the rules of their date. (1/yr) |
| `vacancy_allowance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Rent lost to vacancy and letting. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
