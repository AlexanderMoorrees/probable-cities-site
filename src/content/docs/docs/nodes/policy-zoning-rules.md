---
title: "Zoning rules"
description: "Controls by zone: each parcel gets a maximum floor space ratio (floor area / site area) and whether new housing is allowed, from tables keyed by zone code."
editUrl: false
---

`policy/zoning_rules`

Controls by zone: each parcel gets a maximum floor space ratio (floor area / site area) and whether new housing is allowed, from tables keyed by zone code. Keys may end in \* (CCZ\* covers every Capital City Zone schedule); the most specific key wins. Codes no key matches take the defaults; the share of parcels the tables match is reported, with a warning above 5% unmatched, and a layer of zone codes none of which is matched is refused. The `victoria` preset fills tables left empty with illustrative Melbourne values, not the planning scheme.

## How it works

Tables keyed by zone code: `fsr` (maximum floor space ratio, floor area ÷ site area) and `housing_zones` (1 where new housing is allowed). Keys can end in `*`, so `CCZ*` covers every Capital City Zone schedule, and the most specific key wins (`CCZ1` beats `CCZ*`). Zones not in a table get `default_fsr` / `default_housing`. Feed it each parcel's zone code with **Look up polygon values** (output type `category`). Empty tables take the `preset`'s: `victoria` (the table below), `victoria_2026` (that table, and every other zone in Vicmap Planning in 2026: the Housing Choice and Transport Zone, the growth areas' Urban Growth Zone as the General Residential Zone it's usually applied as, low-density, township and rural zones, old codes), or `none` (new nodes' default; graphs saved before 0.3's generality pass keep `victoria`). On Greater Melbourne's parcels `victoria` names 73% of the zone codes, missing chiefly the Housing Choice and Transport Zone, the old Residential 1 code, the Urban Growth Zone and the Low Density Residential Zone; `victoria_2026` is for graphs that need all of them. Where the zone codes are known when the graph is prepared (imported, or looked up from imported zones onto parcels that stay put), it reports the share of parcels whose code a table names, warns when more than 5% fall to the defaults (naming the codes with most parcels), and refuses codes none of which is named.

Default floor space ratios (illustrative, not the planning scheme: Capital City Zone controls are discretionary, and schedules differ):

| Zones | FSR | Housing |
|---|---|---|
| CCZ1 (Hoddle Grid) | 18 | yes |
| CCZ* | 12 | yes |
| DZ* (Docklands) | 6 | yes |
| CDZ*, PRZ* | 4 | yes |
| MUZ*, C1Z | 3 | yes |
| RGZ* | 2.5 | yes |
| GRZ* | 1.2 | yes |
| NRZ* | 0.7 | yes |
| C2Z | 1.5 | no |
| IN*, SUZ* | 1.0 | no |
| PUZ* | 0.5 | no |
| PPRZ | 0.05 | no |
| TRZ*, others | 0 | no |

## Inputs

| Port | Carries | |
|---|---|---|
| `parcels` | layer | Layer the zone codes are on (filled from `zone`). |
| `zone` | category on parcels | Zone code of each parcel (unconnected: every parcel gets the defaults). |

## Outputs

| Port | Carries | |
|---|---|---|
| `max_fsr` | f64 on parcels | Maximum floor space ratio. |
| `housing` | u8 on parcels | 1 where new housing is allowed. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `default_fsr` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Floor space ratio for zones not in the table (and parcels outside every zone). |
| `default_housing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Whether housing is allowed in zones not in the table (0 or 1). |
| `fsr` |  | Maximum floor space ratio by zone code (empty: the preset's). |
| `housing_zones` |  | 1 where new housing is allowed, by zone code (empty: the preset's). |
| `preset` | `none` | Tables for codes of a planning scheme, used where `fsr` or `housing_zones` is empty. victoria: illustrative values for the Victoria Planning Provisions' main zones (CCZ, DZ, MUZ, GRZ…). victoria\_2026: those, and every other zone in Vicmap Planning in 2026 (HCTZ, the growth areas' UGZ, low-density, township and rural zones, old codes). none: only the tables given. One of `none`, `victoria`, `victoria_2026`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
