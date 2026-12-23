---
title: "Road emissions (air pollutants)"
description: "Road traffic's emissions of nitrogen oxides and fine particles (PM₂.₅) by link and zone a year: vehicle-kilometres of light and heavy vehicles times emission factors per kilometre (by default the…"
editUrl: false
---

`air/road_emissions`

Road traffic's emissions of nitrogen oxides and fine particles (PM₂.₅) by link and zone a year: vehicle-kilometres of light and heavy vehicles times emission factors per kilometre (by default the EMEP/EEA guidebook's Tier 1: exhaust, and tyre, brake and road wear). Electric light vehicles have no exhaust; a link's `exhaust_scale` cleans its exhaust (a low emission zone's newer fleet). Each link's emissions are shared among the zones it crosses, by length, for the air quality models.

## How it works

Each link's vehicle-km a year (`ev_share` from [`fleet/vehicles`](../../nodes/fleet-vehicles/)' `electric_km_share`) from `flow` (the peak hour in the busier direction ÷ `peak_hour_factor` ÷ `peak_direction_share`, or vehicles a day: `flow_basis`) split by `heavy_share`, times factors a km (EMEP/EEA Tier 1 by default: light vehicles' exhaust NOx 0.25 and PM₂.₅ 0.0012 g, heavy 5.6 and 0.12, wear 0.013 and 0.052 g); electric light vehicles (`ev_share`) have no exhaust, `exhaust_scale` multiplies a link's (a low emission zone). By link (`nox`, `pm25`, `vkt`), by zone (`zone_nox`, `zone_pm25`: each link shared among the zones it crosses by length), and in all.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (polygons or grid cells): each link's emissions go to the zones it crosses. |
| `global` | global layer | Run-wide values. |
| `links` | layer | Road links with their lines (from 'Network from lines'). |
| `flow` | f64 on links | Traffic on each link: vehicles an hour in the peak in the busier direction (traffic/static\_assignment's `flow`), or vehicles a day both ways (annual average daily traffic), as `flow_basis` says. |
| `heavy_share` | f64 on links | Heavy vehicles' share of each link's traffic. |
| `exhaust_scale` | f64 on links | Multiplies each link's exhaust emissions (below 1 inside a low emission zone, from a zones field put onto the links). |
| `ev_share` | f64 on global | The share of light vehicles' kilometres driven on electricity (fleet/vehicles' `electric_km_share`: battery electric vehicles', and plug-in hybrids' electric share). |

## Outputs

| Port | Carries | |
|---|---|---|
| `nox` | f64 on links | NOx emitted on the link, t a year (as NO₂). |
| `pm25` | f64 on links | PM₂.₅ emitted on the link, t a year (exhaust and wear). |
| `vkt` | f64 on links | Vehicle-kilometres on the link a year. |
| `zone_nox` | f64 on zones | NOx emitted on the zone's roads, t a year (air/intake\_fraction's `nox`). |
| `zone_pm25` | f64 on zones | PM₂.₅ emitted on the zone's roads, t a year. |
| `nox_total` | f64 on global | NOx emitted on the roads, t a year. |
| `pm25_total` | f64 on global | PM₂.₅ emitted on the roads, t a year. |
| `pm25_exhaust_total` | f64 on global | PM₂.₅ from exhausts, t a year. |
| `vkt_total` | f64 on global | Vehicle-kilometres a year. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `ev_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Light vehicles' electric share where `ev_share` isn't connected. |
| `exhaust_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Exhaust's multiplier where `exhaust_scale` isn't connected. |
| `flow_basis` | `peak_hour` | What `flow` is: the peak hour in the busier direction (÷ `peak_hour_factor` ÷ `peak_direction_share` for a day both ways), or vehicles a day both ways (a daily flow in one direction, as traffic/mesoscopic's, wants doubling first). One of `peak_hour`, `daily`. |
| `heavy_nox` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5.6 | Heavy vehicles' exhaust NOx (as NO₂), g/km. (g/km) |
| `heavy_pm25` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.12 | Heavy vehicles' exhaust PM₂.₅, g/km. (g/km) |
| `heavy_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.07 | Heavy vehicles' share of traffic where `heavy_share` isn't connected. |
| `heavy_wear_pm25` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.052 | Heavy vehicles' tyre, brake and road surface wear, PM₂.₅, g/km. (g/km) |
| `light_nox` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | Light vehicles' exhaust NOx (as NO₂), g/km. (g/km) |
| `light_pm25` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0012 | Light vehicles' exhaust PM₂.₅, g/km. (g/km) |
| `light_wear_pm25` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.013 | Light vehicles' tyre, brake and road surface wear, PM₂.₅, g/km. (g/km) |
| `peak_direction_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | The busier direction's share of a two-way road's peak hour (the planning D factor), for peak-hour flows. |
| `peak_hour_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | The peak hour's share of a day's traffic (the planning K factor), for peak-hour flows. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
