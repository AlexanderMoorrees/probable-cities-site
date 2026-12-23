---
title: "Trade between zones (gravity)"
description: "Each sector's output from the zones that make it to the zones that use it, and out through gateways (ports, airports, freight terminals, the region's edges on major roads), by structural gravity."
editUrl: false
---

`trade/gravity`

Each sector's output from the zones that make it to the zones that use it, and out through gateways (ports, airports, freight terminals, the region's edges on major roads), by structural gravity. Output is made where the sector's jobs are; it is bought where the sectors buying it have their jobs, and by households where they live; flows are doubly constrained (each zone ships what it makes and receives what it uses) and fall with distance at an elasticity, −1.1 on average among structural estimates in Head and Mayer's meta-analysis (−0.93 among all; s.d. about 0.4). Exports reach the gateways, and imports leave them, by each gateway's weight over the same decay. Distances are straight lines between centres times a circuity, and within a zone two thirds of its radius. Tonnes per unit of value turn trade into tonne-kilometres and truck trips.

## How it works

Each sector's output from the zones that make it (its jobs) to the zones that use it (buyers' jobs, households where they live) and out through gateways, by doubly constrained gravity with a distance elasticity (−1.1, Head and Mayer's structural mean). Imports arrive through the gateways by what each zone buys, weighing what the region's output does a unit of value. A sector with no jobs in any zone is spread as all jobs are. Tonnes per unit of value give tonne-kilometres, the mean haul and truck trips by zone and gateway.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones where output is made and used (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `gateways` | layer | Gateways (points): ports, airports, freight terminals, the region's edges on major roads. |
| `global` | global layer | Run-wide values. |
| `jobs` | \[f64; 21\] on zones | Jobs by sector in each zone (where each sector makes its output and buys its inputs). |
| `population` | f64 on zones | Residents in each zone, where households buy. Unconnected or missing: by jobs. |
| `weight` | f64 on gateways | Each gateway's share of the region's trade with the outside, before distance (its capacity, or its share of tonnage). |
| `output` | \[f64; 21\] on global | Output by sector in the region (from the economy). |
| `purchases` | \[f64; 441\] on global | Each sector's purchases of each sector's output in the region (n × n, row by selling sector; from the economy). |
| `local_demand` | \[f64; 21\] on global | Final demand from within the region by sector. |
| `exports` | \[f64; 21\] on global | Sales outside the region by sector. |
| `imports` | f64 on global | Inputs bought from outside the region (they weigh what the region's output does, a unit of value on average). |

## Outputs

| Port | Carries | |
|---|---|---|
| `shipped` | \[f64; 21\] on zones | Value of each sector's output leaving each zone (to zones, itself included, and gateways), a year. |
| `received` | \[f64; 21\] on zones | Value of each sector's output arriving in each zone, a year (imports apart). |
| `imports_received` | f64 on zones | Imports arriving in each zone, a year. |
| `zone_trucks` | f64 on zones | Truck trips a working day starting or ending in each zone. |
| `gateway_exports` | f64 on gateways | Exports leaving through each gateway, a year. |
| `gateway_imports` | f64 on gateways | Imports arriving through each gateway, a year. |
| `gateway_trucks` | f64 on gateways | Truck trips a working day through each gateway. |
| `tonne_km` | f64 on global | Tonne-kilometres of trade in the region a year (to and from gateways included). |
| `mean_haul` | f64 on global | Mean distance of a tonne's trip, km. |
| `within_zones` | f64 on global | Share of trade between zones that stays within its zone. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `circuity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.3 | Road distance per straight-line distance. |
| `elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -1.1 | Elasticity of trade to distance. Head and Mayer (2014): −1.10 on average among structural estimates (s.d. 0.41), −0.93 among all. |
| `min_distance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Shortest distance a trip counts (within small zones). (km) |
| `payload` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Tonnes a truck carries on average. (t) |
| `sectors` | 21 | Number of sectors (the economy's table's). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `tonnes_per_unit` | `0` | Tonnes per unit of value by sector (one number for all, or one per sector; 0: no freight, as for services). Set the region's. |
| `working_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 250 | Working days a year, for trucks a day. (days) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
