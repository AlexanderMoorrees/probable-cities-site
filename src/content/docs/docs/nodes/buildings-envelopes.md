---
title: "Building envelopes"
description: "What each parcel may hold: floors, site coverage and floor space, and its use, from its planning zone (rules by zone code), heritage overlay and height limit, plus floors a policy adds (connect a…"
editUrl: false
---

`buildings/envelopes`

What each parcel may hold: floors, site coverage and floor space, and its use, from its planning zone (rules by zone code), heritage overlay and height limit, plus floors a policy adds (connect a policy control to `extra_floors` for upzoning).

## How it works

What each parcel may hold: floors, site coverage, floor space (the lesser of coverage × floors and the floor space ratio, × site area) and its use (residential, mixed, commercial, industrial or none), from `rules` by zone code (a code, or a prefix ending in `*`; an exact code wins, then the longest prefix). The defaults follow the Victoria Planning Provisions: Neighbourhood Residential 2 storeys, General Residential 3, Residential Growth 4, with ResCode's 60% coverage; mixed use and Commercial 1 eight (the Macaulay Structure Plan's mid-rise); Activity Centre 12, Capital City 40; Precinct and Comprehensive Development zones mixed; industrial low; public, park, transport, port and Commonwealth land not built on. A heritage overlay caps floors at `heritage_floors` (2), a height limit at its floors (`floor_height` 3.2 m), and `extra_floors` (a lever: connect a policy control) adds floors everywhere. Monthly. These rules and ResCode's setbacks are the `victoria` preset, used where `rules` or `setbacks` is empty; `victoria_2026` adds every other zone in Vicmap Planning in 2026 (the Housing Choice and Transport Zone's second schedule at 3 storeys, the Urban Growth Zone as General Residential, low-density, township and rural-living housing, old Business codes, the Priority Development Zone, and the rural zones with no urban development); with `none` (new nodes' default) `rules` must be written and empty `setbacks` means none. On Greater Melbourne's parcels `victoria` names 84% of the zone codes, missing chiefly the Urban Growth Zone's schedules and the Low Density Residential Zone. As zoning rules do, it reports the share of parcels matched by a code or prefix (not by `*` alone), warning above 5% unmatched and refusing codes none of which is matched.

## Inputs

| Port | Carries | |
|---|---|---|
| `parcels` | parcel layer | Parcels. |
| `zone` | category on parcels | Each parcel's planning zone code (e.g. GRZ1 or MUZ from Vicmap Planning, R6 or C4 from New York's zoning districts). |
| `heritage` | f64 on parcels | 1 under a heritage overlay (or the share of the parcel under one). |
| `height_limit` | f64 on parcels | A height limit, metres (a design overlay's; missing: none). |
| `extra_floors` | f64 on parcels | Floors more (or fewer) than the rules allow: the zoning lever (unconnected: `extra_floors` everywhere). |

## Outputs

| Port | Carries | |
|---|---|---|
| `env_floors` | f64 on parcels | Floors allowed. |
| `env_coverage` | f64 on parcels | Share of the parcel a building may cover. |
| `env_floor_area` | f64 on parcels | Floor area allowed, m². |
| `env_use` | category on parcels | What may be built: residential, mixed, commercial, industrial or none. |
| `env_front` | f64 on parcels | Setback from the street, m. |
| `env_side` | f64 on parcels | Setback from the sides, m. |
| `env_rear` | f64 on parcels | Setback from the rear, m. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `extra_floors` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Floors more (or fewer) than the rules allow everywhere, when `extra_floors` isn't connected. |
| `floor_height` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3.2 | Height of a floor, for height limits. (m) |
| `heritage_floors` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Floors allowed under a heritage overlay, at most. |
| `preset` | `none` | Rules and setbacks for a planning scheme's zone codes, used where `rules` or `setbacks` is empty. victoria: the Victoria Planning Provisions' main zones, simplified (ResCode's setbacks). victoria\_2026: those, and every other zone in Vicmap Planning in 2026 (the growth areas' Urban Growth Zone, low-density, township and rural zones, old codes). none: only the rules given. One of `none`, `victoria`, `victoria_2026`. |
| `rules` |  | By zone, separated by ';': a code or a prefix ending in '\*', '=', floors, site coverage, floor space ratio and use (residential, mixed, commercial, industrial or none). An exact code wins, then the longest prefix; '\*' alone catches the rest. Empty: the preset's. The share of parcels matched by a code or prefix (not '\*') is reported, with a warning above 5% unmatched; zone codes none of which is matched are refused. |
| `setbacks` |  | By zone, as `rules`: a code or prefix, '=', the setbacks from the street, the sides and the rear. Empty: the preset's, or none. (m) |
| `time_step` | 1 month | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
