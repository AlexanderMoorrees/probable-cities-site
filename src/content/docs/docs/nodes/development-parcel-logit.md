---
title: "Development (parcel feasibility)"
description: "Redevelops parcels into housing."
editUrl: false
---

`development/parcel_logit`

Redevelops parcels into housing. Parcels where housing is allowed and that aren't protected are tested as sites built to their maximum floor space ratio; the price settles where feasible sites could supply a few years of demand, so tighter zoning means higher prices and less building. Developers pick profitable sites by a logit choice until this year's demand is met.

## How it works

Redevelops parcels into housing.

**Sites.** A parcel where housing is allowed and that isn't protected is a site, built to its zoning capacity (`max_fsr × area`). It needs to add at least `min_dwellings`.

**Feasibility.** At a market price `P` ($ per m² of new floor area):

```text
revenue     = new floor × P × location
acquisition = max(existing floor × existing_value, area × land_value) × location × P / price
margin      = revenue / (new floor × build_cost + acquisition) − 1
```

A site is feasible if its margin is at least `min_margin` (20%). Existing buildings and land cost more when prices are higher, but construction doesn't, so margins rise with the price.

**Market price.** The market price is the lowest at which feasible sites could supply `pipeline_years` (5) of demand. Tighter zoning leaves fewer cheap sites, so the price must rise. It's set each year, within 10× either way of the reference `price` ($6,000/m²). Prices here are construction cost plus margin; a sales premium isn't modelled. `price_index` reports the price relative to the start.

**Demand.** `demand` (3,000 dwellings a year by default) is what's wanted at the reference price. It falls with the market price as `(P / price)^−elasticity` (elasticity 0.8). So zoning that pushes prices up means fewer homes.

**Building.** Projects under way deliver first, at most `max_stage` (600) dwellings a year each, so large sites take several years. New projects are then picked by a **logit choice** on margin: sensitivity × margin plus a Gumbel draw, taken in order. That is sampling without replacement from the logit probabilities. Picking stops once this year's demand is met; a site whose first stage would take the year more than 10% over demand waits (unless nothing has been picked yet).

**Starting stock.** Existing floor space is `existing_fsr × area`, and existing dwellings are that floor space × `residential` ÷ `dwelling_size` (90 m²). In the Melbourne example both come from each parcel's predominant use through recode tables. For example, a house has an FSR of 0.9 and is 65% residential, about one dwelling on a typical lot. An apartment building has an FSR of 4.5 and is all residential. The example starts with about 98,600 dwellings; the 2021 Census counted 103,040 private dwellings.

**Outputs.**
- Per parcel: `floor_area`, `dwellings`, `fsr`, `redeveloped`, and `margin` (at the current price).
- Run-wide: `built`, `total_dwellings`, `price`, `price_index`, `capacity` and `shortfall`.

## Inputs

| Port | Carries | |
|---|---|---|
| `parcels` | layer | Parcels (filled from `area`). |
| `area` | f64 on parcels | Site area, m². |
| `existing_fsr` | f64 on parcels | Floor space ratio of what stands on the parcel at the start. |
| `residential` | f64 on parcels | Share of that floor space that is housing, at the start. |
| `max_fsr` | f64 on parcels | Maximum floor space ratio (zoning). |
| `housing` | f64 on parcels | 1 where new housing is allowed (zoning). |
| `protected` | f64 on parcels | 1 where the parcel can't be redeveloped (heritage, say). |
| `location` | f64 on parcels | Location factor on prices and values (1 = average). |
| `global` | global layer | Run-wide values. |
| `demand` | f64 on global | Dwellings wanted per year at the reference price. |

## Outputs

| Port | Carries | |
|---|---|---|
| `floor_area` | f64 on parcels | Floor area now, m². |
| `dwellings` | f64 on parcels | Dwellings now. |
| `fsr` | f64 on parcels | Floor space ratio now. |
| `redeveloped` | u8 on parcels | 1 once redeveloped during the run. |
| `margin` | f64 on parcels | Development margin at the current price (missing where not a site). |
| `built` | f64 on global | Dwellings added this step (net). |
| `total_dwellings` | f64 on global | Dwellings now, all parcels. |
| `price` | f64 on global | Price of new floor space now, $/m². |
| `price_index` | f64 on global | Price relative to the start (1 = unchanged). |
| `capacity` | f64 on global | Net dwellings all sites feasible at the current price could add. |
| `shortfall` | f64 on global | Dwellings per year wanted at the reference price but not built. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `build_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4500 | Construction cost of new floor space. ($/m²) |
| `demand` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3000 | Dwellings wanted per year at the reference price, when `demand` isn't connected. (dwellings/yr) |
| `dwelling_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 90 | Floor area per new dwelling, including common space. (m²) |
| `elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | How much demand falls as prices rise (demand × (price now / reference)^−elasticity). |
| `existing_fsr` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Existing floor space ratio when `existing_fsr` isn't connected. |
| `existing_value` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 7000 | Price of buying existing floor space, at the reference price. ($/m²) |
| `land_value` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3000 | Least a site costs per m² of site (vacant land), at the reference price. ($/m²) |
| `max_fsr` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Maximum floor space ratio when `max_fsr` isn't connected. |
| `max_stage` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 600 | Most dwellings one project delivers per year; larger sites are built in stages. (dwellings/yr) |
| `min_dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Smallest net gain worth a project. (dwellings) |
| `min_margin` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Margin on cost a project needs to go ahead (0.2 = 20%). |
| `new_residential_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Housing share of new floor space. |
| `pipeline_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | Years of demand that feasible sites supply at the market price. (yr) |
| `price` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6000 | Reference price of new floor space: `demand` is what's wanted at this price, and `existing_value` and `land_value` are quoted at it. (Prices here are cost plus margin; a sales premium isn't modelled.) ($/m²) |
| `residential_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Housing share of existing floor space when `residential` isn't connected. |
| `sensitivity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | How strongly developers prefer higher margins (logit scale; 0 = any feasible site equally). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
