---
title: "Short stays and vacant dwellings"
description: "Dwellings off the long-term rental market: let as short stays, as their revenue after the short stay levy compares with long-term rent, and held vacant, as the vacant residential land tax raises the…"
editUrl: false
---

`tenure/short_stay`

Dwellings off the long-term rental market: let as short stays, as their revenue after the short stay levy compares with long-term rent, and held vacant, as the vacant residential land tax raises the cost of leaving them empty. Their total goes to the regional market. The mechanisms are general; the default levy and tax are Victoria's by date and the starting shares Greater Melbourne's, so set `levy`, `vacancy_tax` and the shares for anywhere else.

## How it works

Dwellings off the long-term rental market, by zone or for a region (with no layer connected, one run-wide value): let as short stays, and held vacant. The share let short term starts at `short_stays` ÷ `dwellings` (or `stay_share`: 0.6% for Greater Melbourne from Inside Airbnb's whole homes with a review in the year to September 2026) and moves in log-odds at `stay_elasticity` with the log of short stays' net revenue against long-term rent, from the start's: the short stay levy (`levy`, dated: 7.5% of booking fees from 2025) borne by hosts at `levy_incidence`, out of revenue net of `stay_costs`, and short stays' prices (`stay_price_index`, or rents) against rents. The share held vacant starts at `held_vacant` ÷ `dwellings` (or `vacant_share`, 0.4%: the Parliamentary Budget Office's estimate of metropolitan dwellings liable after exemptions) and falls in log-odds at `vacancy_elasticity` per unit of the log of the cost of holding a dwelling vacant, the rent forgone (`gross_yield` scaled by rents over prices) plus the vacant residential land tax (`vacancy_tax`, dated: 1% of capital improved value from 2018 in inner and middle Melbourne, 2% for land liable since before from 2025 and 3% from 2026; ``rules/au.ron`'s `vacant_residential_land_tax_metropolitan`` weights the region's stock, half reached only from 2025), against that cost at the start's tax: the tax's change alone, so rents moving don't move it. Outputs: short stays, held vacant and their sum (`withdrawn`) by zone and region, and the rates in force; `region_withdrawn` goes to Housing market's `withdrawn` (a delayed edge). The responses and the levy's incidence are judgement until data on short stays over time is in hand.

Parameters and posterior: Uncertain parameters.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs)), filled from the connected fields; with none, one run-wide value (a region). |
| `global` | global layer | Run-wide values. |
| `dwellings` | f64 on zones | Dwellings now (from the market or development). |
| `short_stays` | f64 on zones | Dwellings let short term at the start (Inside Airbnb's whole homes booked through the year), read when the dwellings are first known: connect it directly, since a delayed connection reads 0 then, taken as none. Unconnected: `stay_share` of the dwellings. |
| `held_vacant` | f64 on zones | Dwellings held vacant at the start (empty all year, not for sale or rent), read as `short_stays` is. Unconnected: `vacant_share` of the dwellings. |
| `rent_index` | f64 on global | Long-term rents ÷ at the start (from the market). |
| `price_index` | f64 on global | Dwelling prices ÷ at the start (from the market), for the yield now. |
| `stay_price_index` | f64 on global | Short stays' nightly prices ÷ at the start. Unconnected: they follow long-term rents. |

## Outputs

| Port | Carries | |
|---|---|---|
| `short_stays_now` | f64 on zones | Dwellings let short term. |
| `held_vacant_now` | f64 on zones | Dwellings held vacant. |
| `withdrawn` | f64 on zones | Dwellings off the long-term market: let short term or held vacant. |
| `region_short_stays` | f64 on global | Dwellings let short term in the region. |
| `region_held_vacant` | f64 on global | Dwellings held vacant in the region. |
| `region_withdrawn` | f64 on global | Dwellings off the long-term market in the region (for Housing market's `withdrawn`). |
| `levy_rate` | f64 on global | The short stay levy now, a share of booking fees. |
| `vacancy_tax_rate` | f64 on global | The vacant residential land tax now, a share of capital improved value. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Dwellings when `dwellings` isn't connected. |
| `gross_yield` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.035 | Long-term rent ÷ value at the start, scaled by rents over prices for the yield now. (1/yr) |
| `levy` | `2025-01-01: 7.5%` | The short stay levy, a share of booking fees: 'DATE: rate' a line ('DATE: none' to end it). Victoria's from 2025. |
| `levy_incidence` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of the levy hosts bear (the rest is passed on to guests; judgement). |
| `start` |  | The date the run starts (time 0), YYYY-MM-DD, YYYY-MM, YYYY or a decimal year, if not the run's (Run settings). Empty: the run's. |
| `stay_costs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.35 | Platform fees, cleaning, furnishing and management as a share of booking revenue (judgement). |
| `stay_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Change in the log-odds of a dwelling being let short term per unit change in the log of short stays' net revenue against long-term rent (judgement). |
| `stay_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.006 | Share of dwellings let short term at the start when `short_stays` isn't connected (Greater Melbourne, September 2026: about 12,800 whole homes with a review in the year, Inside Airbnb, of about 2.1 million dwellings). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `vacancy_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Fall in the log-odds of a dwelling being held vacant per unit of the log of its cost, the rent forgone plus the vacant residential land tax, against the cost at the start's tax (judgement: from 1% to 3% on a dwelling yielding 3.5% raises the cost by 0.36 in logs; many long-vacant dwellings are in estates, disputes or repair). |
| `vacancy_tax` | `2018-01-01: 1% 2025-01-01: 2% 2026-01-01: 3%` | The vacant residential land tax on a dwelling vacant year after year, a share of its capital improved value: 'DATE: rate' a line. Inner and middle Melbourne's. |
| `vacant_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.004 | Share of dwellings held vacant at the start when `held_vacant` isn't connected (metropolitan Melbourne: about 8,000 dwellings liable for the vacant residential land tax after exemptions, 0.4%, by the Parliamentary Budget Office's estimate; 1.4% used no water through 2019). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
