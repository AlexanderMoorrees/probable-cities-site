---
title: "Development (buildings)"
description: "Redevelopment at building scale: on each parcel not already under way, a new building filling its envelope is worth building when its sale value covers construction (by type and height), the…"
editUrl: false
---

`development/building`

Redevelopment at building scale: on each parcel not already under way, a new building filling its envelope is worth building when its sale value covers construction (by type and height), the developer's margin, demolition and buying what stands there. Such parcels start projects with a chance rising with the surplus (lower under heritage overlays), optionally capped by a demand for floor area. Construction projects carry them out.

## How it works

On each parcel with nothing under way: is a new building filling the envelope worth building? Defaults: the median costs on inner Melbourne's 2024 building permits for new buildings, on Melbourne's types: detached $2,250/m², terrace 2,300, walk-up 3,600, mid-rise 3,950 and above 10 floors 4,100, tower 4,100 and above 20 floors 4,300, commercial 3,700, shed 1,000), the developer's `margin` (17%), demolition (`demolition_cost` $150/m²) and what stands there now (`floor_area_on` × `price_existing`). Only a gain of `min_gain` (1.5×) the floor space standing is considered. The surplus is the value over the outlay, less one, and the yearly chance of a start rises with it by a logistic: 2 × `rate` ÷ (1 + e^(−`sensitivity` × surplus)) − `rate` (rate 0.7% a year, calibrated to Kensington's permits; sensitivity 10), less under a heritage overlay (`heritage_factor` 0.2); an optional `demand` caps the floor space started each year, best surplus first. Outputs the starts (with their use, labelled by `use_names`, CLUE's by default; floors; and dwellings: residential floor space × `residential_share` ÷ `dwelling_size` for flats, one per house) for [`construction/projects`](../../nodes/construction-projects/), each parcel's surplus and feasibility, and counts.

## Inputs

| Port | Carries | |
|---|---|---|
| `parcels` | parcel layer | Parcels. |
| `global` | global layer | Run-wide values. |
| `env_floor_area` | f64 on parcels | Floor area the envelope allows, m² (from 'Building envelopes'). |
| `env_floors` | f64 on parcels | Floors it allows. |
| `env_use` | category on parcels | What it allows: residential, mixed, commercial, industrial or none. |
| `heritage` | f64 on parcels | 1 under a heritage overlay. |
| `floor_area_on` | f64 on parcels | Floor area standing on the parcel, m² (from construction projects, delayed). |
| `busy` | f64 on parcels | 1 while a project is under way on it (from construction projects, delayed). |
| `price` | f64 on parcels | What new residential floor space sells for, $/m² (unconnected: `price`). |
| `price_existing` | f64 on parcels | What existing floor space costs to buy, $/m² (unconnected: `price_existing`). |
| `cost_index` | f64 on global | Construction costs relative to `costs`. |
| `demand` | f64 on global | Floor area wanted a year, m² (missing: no cap). |

## Outputs

| Port | Carries | |
|---|---|---|
| `start` | f64 on parcels | Floor area of a new building to start now, m² (0: none). |
| `start_use` | category on parcels | Its use. |
| `start_floors` | f64 on parcels | Its floors. |
| `start_dwellings` | f64 on parcels | Its dwellings. |
| `surplus` | f64 on parcels | What a new building would leave beyond its costs, as a share of them (missing: not allowed). |
| `feasible` | u8 on parcels | 1 where a new building pays. |
| `starts` | f64 on global | Projects started this step. |
| `started_floor_area` | f64 on global | Floor area started this step, m². |
| `feasible_count` | f64 on global | Parcels where a new building pays. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `costs` | `{"commercial":3700,"detached":2250,"mid-rise":3950,"mid-rise above 10":4100,"shed":1000,"terrace":2300,"tower":4100,"tower above 20":4300,"walk-up":3600}` | Construction costs by type of the typology library: each type's name, and a type's name with ' above N' for its buildings of more than N floors. A new building's type is the library's for its use (flats over shops for mixed use, a type without dwellings for offices and industry) and floors. Default: median costs on inner Melbourne's building permits for new buildings, 2024 (VBA Building Permit Activity Data: house up to 2 floors, townhouse, flats of 3 and 4 floors, 5 to 10, above 20, office; warehouses across Melbourne; 11 to 20 floors judgement, between its neighbours). Permits record the cost estimated when they're issued, which can fall short of the final cost. ($/m²) |
| `demolition_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 150 | Cost of demolishing existing floor space (judgement from Melbourne's demolition permits, 2024 (VBA): a median of $17,600 to clear a house, and $143/m² where a house's floor area is given; larger buildings' few permits scatter widely). ($/m²) |
| `dwelling_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 75 | Floor area per apartment. (m²) |
| `heritage_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | The chance under a heritage overlay, as a share of elsewhere. |
| `house_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 150 | Floor area per house or townhouse. (m²) |
| `margin` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.17 | The developer's margin on costs (17%: RBA RDP 2020-04). |
| `min_gain` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | A new building must hold this many times the floor area standing. |
| `price` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9500 | What new residential floor space sells for when `price` isn't connected (judgement for inner Melbourne, 2025). ($/m²) |
| `price_existing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8000 | What existing floor space costs to buy when `price_existing` isn't connected (judgement: Kensington's median house, about $1.2 million, over 150 m²). ($/m²) |
| `price_industrial` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2500 | What new industrial floor space sells for. ($/m²) |
| `price_office` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6000 | What new offices sell for. ($/m²) |
| `rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.007 | Chance a year, at most, that a parcel where a new building pays starts one: reached as the surplus grows, half of it at a surplus of about 11% (calibrated to Kensington's building permits, 2013–2020, at the default costs and prices; for scale, Australia demolishes about 0.08% of its dwellings a year to build more on their land). (1/yr) |
| `residential_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Share of a mixed-use building's floor area that is dwellings. |
| `sensitivity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | How fast the chance rises with the surplus (a logit's slope). |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `typologies` | `melbourne` | Building types (new buildings' types, for their costs): a library shipped with the app (melbourne: Greater Melbourne's seven common types, typologies/melbourne.ron), or `file` for `typologies_file`. One of `melbourne`, `file`. |
| `typologies_file` |  | A typology library file (relative to the graph), when `typologies` is `file`. |
| `use_names` | see the app | Labels new buildings' uses get (`start_use`), separated by ';': houses and townhouses, apartments, offices and shops, industry. Default: CLUE's names (City of Melbourne), which construction projects' `functions` expects by default. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
