---
title: "Freight tours"
description: "A day of deliveries to firms from the depot nearest each, in tours built by cheapest insertion with time windows (Solomon 1987), as legs for a traffic model to drive: each firm receives a Poisson…"
editUrl: false
---

`generate/freight_tours`

A day of deliveries to firms from the depot nearest each, in tours built by cheapest insertion with time windows (Solomon 1987), as legs for a traffic model to drive: each firm receives a Poisson number of deliveries in proportion to its jobs, within its opening hours or a narrower window; each depot's trucks take them tour by tour until none fits the stops, windows or shift.

## How it works

Before the run: a day of deliveries to `firms` (Poisson, `deliveries_per_job` 0.05 × jobs, or `deliveries`) from the nearest of the `depots` (`trucks` each), within opening hours (`opens` 7:00 to `closes` 17:00; `narrow_share` 30% within `narrow_hours`, 2), taking `stop_minutes` (15). Each depot's trucks take them tour by tour by cheapest insertion (Solomon 1987): a tour starts with the farthest delivery a truck can reach in time and adds the delivery whose cheapest feasible place adds least, until none fits the `stops` (20), the windows or the shift (`shift_start` 6:00, `shift_hours` 10); planned on straight lines × `detour` (1.3) at `speed` (30 km/h). Gives a `legs` layer of lines with `departure`, `tour`, `stop`, `depot` and `truck`, for traffic's `trucks`; the report counts deliveries served and unserved.

## Inputs

| Port | Carries | |
|---|---|---|
| `firms` | layer | Places receiving deliveries (establishments, sites). |
| `jobs` | f64 on firms | Jobs at each (deliveries are in proportion). |
| `deliveries` | f64 on firms | Deliveries a day to each, on average (unconnected or missing: jobs × `deliveries_per_job`). |
| `depots` | layer | Depots the trucks leave from and return to. |
| `trucks` | f64 on depots | Trucks at each depot. |

## Outputs

| Port | Carries | |
|---|---|---|
| `legs` | trip layer | The tours' legs: lines from stop to stop (depot first and last), each leaving when planned. |
| `departure` | f64 on legs | Seconds after midnight the leg leaves. |
| `tour` | f64 on legs | The tour's number. |
| `stop` | f64 on legs | The leg's place in its tour (1 for the leg from the depot). |
| `depot` | f64 on legs | The depot (its row). |
| `truck` | f64 on legs | 1: every leg is driven by a truck (for a traffic model's `car` or `truck` input). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `closes` | 17 | When firms close for deliveries. (h) |
| `deliveries_per_job` | 0.05 | Deliveries a day per job when `deliveries` isn't connected. (1/day) |
| `detour` | 1.3 | Road distance ÷ straight-line distance, for planning. |
| `narrow_hours` | 2 | Length of the narrower windows. (h) |
| `narrow_share` | 0.3 | Share of deliveries with a narrower window, of `narrow_hours`, somewhere in the opening hours. |
| `opens` | 7 | When firms open for deliveries (hour of the day). (h) |
| `shift_hours` | 10 | Longest a tour may last, depot to depot. (h) |
| `shift_start` | 6 | When trucks may leave their depot. (h) |
| `speed` | 30 | Planning speed along the roads. (km/h) |
| `stop_minutes` | 15 | Minutes at each delivery. (min) |
| `stops` | 20 | Most deliveries a truck makes on a tour. |
| `trucks` | 20 | Trucks at each depot when `trucks` isn't connected. |
