---
title: "Mode choice"
description: "How each trip is made: driving, as a passenger, by public transport, walking or cycling, by a multinomial logit on minutes door to door, with constants calibrated so the shares by distance match the…"
editUrl: false
---

`travel/mode_choice`

How each trip is made: driving, as a passenger, by public transport, walking or cycling, by a multinomial logit on minutes door to door, with constants calibrated so the shares by distance match the survey modes the trips carry (VISTA's). Times are from distance at each mode's speed, or connected: congested car times from traffic, transit times from accessibility. A person who can't drive doesn't. Gives each trip's mode and whether it adds a car to the roads.

## How it works

How each trip is made: driving, a car passenger, public transport, walking or cycling, by a multinomial logit on minutes door to door (`beta` 0.06 a minute): in-vehicle time from the straight `distance` × `detour` at each mode's speed (car 30 km/h, transit 22, walking 4.8, cycling 15), or connected (`car_minutes` from traffic, `transit_minutes`), plus `car_access` (5 min) or `transit_wait` (15). Each mode has a constant in each of five distance bands (under 1, 1–3, 3–7, 7–15, 15+ km), calibrated when the run starts so the shares match the `survey_mode`s the trips carry. Driving needs `can_drive`. Each step draws again. Outputs `mode`, `car` (for traffic) and `minutes` on the trips, and each mode's share.

## Inputs

| Port | Carries | |
|---|---|---|
| `trips` | layer | Trips (from 'Activity plans'). |
| `global` | global layer | Run-wide values. |
| `distance` | f64 on trips | Straight-line length, km. |
| `survey_mode` | category on trips | How the survey trip it copies was made (VISTA's linkmode, the US NHTS's TRPTRANS), to calibrate to. Unconnected: no calibration (constants 0). |
| `purpose` | category on trips | What it's for (from activity plans): the constants are calibrated for each purpose apart, so journeys to work keep the survey's modes for work. Unconnected: all together. |
| `can_drive` | f64 on trips | 1 if the person making it can drive (a licence and a car), 0 if not. |
| `car_minutes` | f64 on trips | Minutes by car on the roads (from traffic, delayed; missing: from distance at `car_kmh`). |
| `transit_minutes` | f64 on trips | Minutes by public transport door to door (missing: from distance at `transit_kmh` plus `transit_wait`). |

## Outputs

| Port | Carries | |
|---|---|---|
| `mode` | category on trips | How it's made. |
| `car` | f64 on trips | 1 if driven (a car on the roads, for traffic), 0 if not. |
| `minutes` | f64 on trips | Minutes door to door by its mode. |
| `driver_share` | f64 on global | Share of trips driven. |
| `passenger_share` | f64 on global | Share of trips as a car passenger. |
| `transit_share` | f64 on global | Share of trips by public transport. |
| `walk_share` | f64 on global | Share of trips walked. |
| `cycle_share` | f64 on global | Share of trips cycled. |
| `mean_minutes` | f64 on global | Mean trip, minutes door to door. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `beta` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.06 | How much a minute door to door counts against a mode. (1/min) |
| `car_access` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | Minutes to and from the car (parking). (min) |
| `car_kmh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Car speed on the roads when `car_minutes` isn't connected. (km/h) |
| `cycle_kmh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Cycling speed. (km/h) |
| `detour` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.3 | Road distance ÷ straight-line distance. |
| `mode_labels` | see the app | How the survey's mode labels map to the five modes: `label, label = mode` separated by ';' (modes: car driver, car passenger, public transport, walking, cycling). Labels left out don't calibrate, and are reported. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `transit_kmh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 22 | Public transport speed in the vehicle when `transit_minutes` isn't connected. (km/h) |
| `transit_wait` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Minutes walking to and from stops and waiting, when `transit_minutes` isn't connected. (min) |
| `walk_kmh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4.8 | Walking speed. (km/h) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
