---
title: "Commercial space"
description: "A market for one kind of commercial floor space (office, retail or industrial; one node each) by zone, quarterly, after DiPasquale and Wheaton's four quadrants."
editUrl: false
---

`commercial/space`

A market for one kind of commercial floor space (office, retail or industrial; one node each) by zone, quarterly, after DiPasquale and Wheaton's four quadrants. Demand is the space's jobs × floor space per job (or the space wanted, from retail catchments), less as real rents rise; rents answer vacancy against its natural rate (about 2% a year per point, Wheaton and Torto 1988); values capitalise rents at the long-term interest rate plus a risk premium; construction starts answer value ÷ construction cost to a power, start replacing depreciation at the start's q, and finish after the time to build; stock depreciates. Each zone is its own market, its building limited by its capacity, so new space goes where vacancy is low, rents high and there is room. Writes stock, vacancy, rents, values, starts and completions, and the jobs the space holds (employment's capacity).

## How it works

A market for one kind of floor space (office, retail or industrial; one node each) by zone, quarterly, after DiPasquale and Wheaton's four quadrants. Occupiers want the space's jobs (`jobs` by sector × `sector_shares`) × floor space per job (each zone's from its stock, jobs and vacancy at the start; else `space_per_job`, 47 m² for offices, the US CBECS 2018 mean; changing by `space_per_job_growth`), or a `space_demand` (retail catchments' supportable space, say) taken relative to its first value in each zone, so the start holds still; while a connected space demand isn't known yet (through a delayed connection, or from a slower model), the start's. While a connected `jobs` isn't known yet (a delayed connection in a loop), each zone's space a job waits for the first step at which it is. They want less as real rents rise (× rent^−`demand_elasticity`); wanting more than there is counts as negative vacancy, up to a fifth of the stock. Rents answer vacancy against `natural_vacancy` (8%): their log changes by `rent_adjustment` (2) × (natural − vacancy) a year (Wheaton and Torto 1988), so, with occupiers' response, they close about a third of their gap to the market-clearing rent a year (Englund et al. 2008). Values are rents capitalised at the long-term interest rate (`interest_rate`, an input, from the market's first step) plus `risk_premium` (3 points); starts are `depreciation` (1.5% a year, Bokhari and Geltner 2018) × q^`supply_elasticity` (2) × stock a year, q = value ÷ construction cost (`cost_index`, or `cost_growth`) × `start_q` (1: building replaces depreciation at the start), plus `room_take` × q^η of a zone's unbuilt capacity; they finish after `build_time` (2 years), the pipeline starting full of the start's starts. A zone's `capacity` (planning's, read every step) or `capacity_factor` × its start's stock limits building. A zone with no space, none coming and no room to build has no market: its rents and values are unknown (NaN) and it holds no jobs. A market keeping up with demand growing g a year needs q = (1 + g/δ)^(1/η) for good (rents 41% up at 1.5% a year with the defaults), so a market growing at its start should set `start_q`. Writes stock, occupied space, vacancy, rent and value indexes, starts, completions, space under construction, the jobs the space holds (`job_capacity`, for employment's `capacity`), region totals and the capitalisation rate.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (blocks, census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `jobs` | f64 on zones | Jobs by sector now (from employment), of which `sector_shares` use this kind of space. |
| `space_demand` | f64 on zones | Floor space wanted now (m², or any measure of it: retail catchments' supportable space, say), in place of jobs × space per job. Taken relative to its first value in each zone, so the start's occupied space stays stock × (1 − vacancy) and the start holds still. Missing: from jobs. |
| `initial_stock` | f64 on zones | Floor space at the start (m²), e.g. a land use survey's. Unconnected or missing: the start's demand ÷ (1 − natural vacancy). |
| `initial_vacancy` | f64 on zones | Vacancy at the start (a share of stock): with the start's stock and jobs, it sets each zone's floor space per job. Unconnected or missing: the natural rate. |
| `capacity` | f64 on zones | The most floor space of this kind a zone may hold (m², from planning controls or envelopes), read every step. Unconnected or missing: `capacity_factor` × the start's (no limit when 0). |
| `interest_rate` | f64 on global | The long-term interest rate now (a fraction: the 10-year government bond yield, say). |
| `cost_index` | f64 on global | Construction cost, any index, taken relative to its first value. Unconnected: `cost_growth`. |
| `price_index` | f64 on global | Consumer prices, any index, taken relative to its first value: rents and values are in its money, as construction costs are. Unconnected: unchanged. |

## Outputs

| Port | Carries | |
|---|---|---|
| `stock` | f64 on zones | Floor space now (m²). |
| `occupied` | f64 on zones | Floor space occupied now (m²). |
| `vacancy` | f64 on zones | Vacant ÷ stock now (NaN with no stock). |
| `rent_index` | f64 on zones | Rents relative to the start (in the price index's money). |
| `value_index` | f64 on zones | Values relative to the start. |
| `starts` | f64 on zones | Floor space started in the step (m²). |
| `completions` | f64 on zones | Floor space finished in the step (m²). |
| `under_construction` | f64 on zones | Floor space started and not yet finished (m²). |
| `job_capacity` | f64 on zones | Jobs the floor space holds full: stock ÷ floor space per job (for employment's `capacity`). |
| `region_stock` | f64 on global | Floor space in the region now (m²). |
| `region_vacancy` | f64 on global | The region's vacant ÷ stock now. |
| `region_rent_index` | f64 on global | Rents relative to the start, weighted by stock. |
| `region_completions` | f64 on global | Floor space finished in the step in the region (m²). |
| `cap_rate` | f64 on global | The capitalisation rate now: interest + risk premium. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `build_time` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Years from start to completion (rounded to whole steps, at least one). (yr) |
| `capacity_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | A zone's capacity as a multiple of its start's stock when `capacity` isn't connected (0: no limit). |
| `cost_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Construction cost's growth a year when `cost_index` isn't connected. (1/yr) |
| `demand_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Floor space per occupier's elasticity to real rents: occupiers want the start's space × (rent ÷ the start's)^−elasticity. With `rent_adjustment`, rents close rent\_adjustment × elasticity × (1 − vacancy) of the gap to the rent that clears the market a year, which damps the cycle. |
| `depreciation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.015 | Stock lost a year to age and obsolescence. (1/yr) |
| `interest_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.04 | The long-term interest rate when `interest_rate` isn't connected. |
| `natural_vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Vacancy at which rents hold. |
| `rent_adjustment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Rents' log change a year per unit of vacancy below the natural rate (2: 2% a year per point). (1/yr) |
| `risk_premium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | The capitalisation rate's margin over the long-term interest rate. |
| `room_take` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Share of a zone's unbuilt capacity started a year at a q of 1, on top of replacing depreciation: lets zones with room but little space grow (0: none). (1/yr) |
| `sector_shares` | `1` | Each sector's share of its jobs in this kind of space (one for all, or one per sector). |
| `sectors` | 1 | Number of sectors (the width of `jobs`). |
| `space_per_job` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 47 | Floor space a job occupies, where the start's stock and jobs don't give it. (m²) |
| `space_per_job_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Change a year in floor space per job (negative as workplaces densify). (1/yr) |
| `start_q` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Value ÷ construction cost at the start (1: starts replace depreciation). |
| `supply_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Construction starts' power on value ÷ cost. |
| `time_step` | 3 months | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
