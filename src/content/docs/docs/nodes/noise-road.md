---
title: "Road noise (CNOSSOS-EU)"
description: "Road traffic noise: each link's sound power by CNOSSOS-EU's road source model (light, medium and heavy vehicles' rolling and propulsion noise by octave band, from flows and speeds), spread to…"
editUrl: false
---

`noise/road`

Road traffic noise: each link's sound power by CNOSSOS-EU's road source model (light, medium and heavy vehicles' rolling and propulsion noise by octave band, from flows and speeds), spread to receivers with ground and buildings' screening simplified, as Lden and Lnight; people above the reporting bands and WHO's guidelines; high annoyance, high sleep disturbance and ischaemic heart disease by Directive 2020/367's assessment methods.

## How it works

CNOSSOS-EU's road source by octave band for light, medium and heavy vehicles (`heavy_category_3` splits heavy) at each link's `speed`, with the temperature correction; electric light vehicles rolling noise only. Pieces of road as point sources heard at the `receivers`' centres at 4 m: spreading, ground (`ground`) and screening by buildings beyond `open_distance` (`built_share`), within `radius`. Day, evening and night from `day_share`, `evening_share`, `night_share`; Lden and Lnight by receiver; people at or above the reporting bands and WHO's guidelines; high annoyance and high sleep disturbance (Directive 2020/367, from `lden_from` and `lnight_from`) and ischaemic heart disease's cases (`ihd_incidence`) by receiver and in all; a `group`'s mean Lden.

## Inputs

| Port | Carries | |
|---|---|---|
| `receivers` | layer | Where people are heard: buildings, lots, mesh blocks, grid cells or zones, at their centres. |
| `global` | global layer | Run-wide values. |
| `links` | layer | Road links with their lines (from 'Network from lines'). |
| `flow` | f64 on links | Traffic on each link: vehicles an hour in the peak in the busier direction (traffic/static\_assignment's `flow`), or vehicles a day both ways (annual average daily traffic), as `flow_basis` says. |
| `heavy_share` | f64 on links | Heavy vehicles' share of each link's traffic. |
| `speed` | f64 on links | Speed on each link, km/h: its speed limit, the representative speed CNOSSOS takes (missing: `default_speed`). |
| `ev_share` | f64 on global | The share of light vehicles' kilometres driven on electricity, rolling noise only (fleet/vehicles' `electric_km_share`). |
| `people` | f64 on receivers | People at each receiver. |
| `built_share` | f64 on receivers | The built share of the land between the roads and each receiver, for screening. |
| `group` | f64 on receivers | A group of receivers whose people's noise to report apart (1 in it, 0 not: a district, the lowest-income areas). Unconnected: none. |

## Outputs

| Port | Carries | |
|---|---|---|
| `lden` | f64 on receivers | Lden at the receiver (4 m, its centre), dB(A); NaN with no road within reach. |
| `lnight` | f64 on receivers | Lnight at the receiver, dB(A). |
| `highly_annoyed` | f64 on receivers | People highly annoyed by road noise. |
| `highly_sleep_disturbed` | f64 on receivers | People highly sleep disturbed by road noise. |
| `ihd_cases` | f64 on receivers | New cases of ischaemic heart disease a year attributable to road noise. |
| `people_lden_55` | f64 on global | People at Lden 55 dB or more (the lowest reporting band). |
| `people_lden_65` | f64 on global | People at Lden 65 dB or more. |
| `people_lden_75` | f64 on global | People at Lden 75 dB or more. |
| `people_lnight_50` | f64 on global | People at Lnight 50 dB or more. |
| `people_lnight_60` | f64 on global | People at Lnight 60 dB or more. |
| `people_above_guideline` | f64 on global | People above WHO's guideline for road noise, Lden 53 dB. |
| `people_above_night_guideline` | f64 on global | People above WHO's night guideline for road noise, Lnight 45 dB. |
| `highly_annoyed_total` | f64 on global | People highly annoyed by road noise. |
| `sleep_disturbed_total` | f64 on global | People highly sleep disturbed by road noise. |
| `ihd_cases_total` | f64 on global | New cases of ischaemic heart disease a year attributable to road noise. |
| `mean_lden` | f64 on global | Lden averaged over people (arithmetic, dB), where roads are within reach. |
| `group_mean_lden` | f64 on global | Lden averaged over the group's people (NaN without a group). |
| `group_people_lden_55` | f64 on global | The group's people at Lden 55 dB or more. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `built_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | The built share where `built_share` isn't connected. |
| `day_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.75 | The day's (07–19) share of a day's traffic (the three shares are scaled to add up to 1). |
| `default_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50 | Speed where a link has none. (km/h) |
| `ev_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Light vehicles' electric share where `ev_share` isn't connected. |
| `evening_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | The evening's (19–23) share. |
| `flow_basis` | `peak_hour` | What `flow` is: the peak hour in the busier direction (÷ `peak_hour_factor` ÷ `peak_direction_share` for a day both ways), or vehicles a day both ways (a daily flow in one direction, as traffic/mesoscopic's, wants doubling first). One of `peak_hour`, `daily`. |
| `ground` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The share of porous ground (grass, gardens) between roads and receivers, for ground attenuation (0: all hard). |
| `heavy_category_3` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The share of heavy vehicles that are heavy duty (CNOSSOS's category 3, three axles or more; the rest medium, category 2). |
| `heavy_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.07 | Heavy vehicles' share of traffic where `heavy_share` isn't connected. |
| `ihd_incidence` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 275 | New cases of ischaemic heart disease a year per 100,000 people (the place's, from its health statistics). (per 100,000 a year) |
| `lden_from` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 55 | High annoyance is counted from this Lden. (dB) |
| `lnight_from` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 50 | High sleep disturbance is counted from this Lnight. (dB) |
| `min_distance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | The nearest a receiver is taken to be to a road. (m) |
| `night_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | The night's (23–07) share. |
| `open_distance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | The first metres from a road with no screening (its reserve and front setbacks). (m) |
| `peak_direction_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | The busier direction's share of a two-way road's peak hour (the planning D factor), for peak-hour flows. |
| `peak_hour_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | The peak hour's share of a day's traffic (the planning K factor), for peak-hour flows. |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 300 | Roads within this distance of a receiver are heard. (m) |
| `temperature` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | The year's mean air temperature, for rolling noise's correction (none at 20 °C). (°C) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
