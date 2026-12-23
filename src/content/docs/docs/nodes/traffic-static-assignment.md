---
title: "Traffic (static assignment)"
description: "Morning-peak car commuting: trips from residents to jobs (a gravity model on travel times), loaded onto the road network at user equilibrium (Algorithm B with BPR congestion, or Frank–Wolfe)."
editUrl: false
---

`traffic/static_assignment`

Morning-peak car commuting: trips from residents to jobs (a gravity model on travel times), loaded onto the road network at user equilibrium (Algorithm B with BPR congestion, or Frank–Wolfe). Gives link flows and congested times, commute times and vehicle-kilometres.

## How it works

Morning-peak car commuting. Car commuters leaving each zone are residents × `employment_rate` (0.49) × `travel_share` (85% of the employed travel to work on a normal working day) × `car_share` (of those who travel) × `peak_share` (35% in the peak hour); a doubly constrained gravity model, balanced until both origins and destinations match, sends them to jobs, on the times the previous step started and ended with, averaged (so distribution and congestion settle rather than swing); they are loaded onto the network at user equilibrium with BPR delays (0.15, 4; capped at `max_delay` 10 × free flow). The default `method` is **Algorithm B**: flows by origin on acyclic bushes, shifted from longer to shorter paths until the relative gap (the time spent beyond everyone's shortest path, as a share) is below `gap` (1e-4; Greater Melbourne uses 0.01), at most `iterations` passes a step; bushes carry over from step to step, so after the first year a step usually takes one pass. `frank_wolfe` is 0.1's method, `iterations` all-or-nothing loads averaged, kept to compare against: at 6 iterations it reaches a gap of about 0.03, and in heavy congestion its times are well short of equilibrium. Capacities and speeds come from each road's class and lanes, by `road_classes` (`class = km/h, lanes, vehicles/h per lane`, `*` for the rest; by default OSM's classes with Austroads planning values: 2,000 vehicles per lane per hour on motorways, 1,800 on trunk roads, 900–1,000 on signalised arterials). Untagged lanes take the class's default (an untagged one-way road that isn't a motorway is one carriageway of a divided road, so half of it). Outputs: link flows, times and v/c by the busier direction; `link_times`, both directions, for accessibility; commute times by zone; daily vehicle-kilometres (the peak hour's ÷ 0.1), peak vehicle-hours, a congestion index (peak ÷ free-flow time over all trips) and the mean commute. Links closed by an infrastructure model (`open`) carry nothing; when the open links change, the step first settles on the new network without averaging in the old network's times.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `nodes` | layer | Network nodes (from 'Network from lines'). |
| `links` | layer | Network links (from 'Network from lines'). |
| `from` | u32 on links | Start node of each link. |
| `to` | u32 on links | End node of each link. |
| `length` | f64 on links | Link length, m. |
| `class` | category on links | Road class (OSM highway), for default speeds and capacities. |
| `oneway` | category on links | One-way flag (OSM oneway). |
| `speed` | f64 on links | Speed limit, km/h (missing: the class's default). |
| `lanes` | f64 on links | Lanes (missing: the class's default). |
| `hgv` | category on links | Heavy goods vehicle access (OSM hgv), for trucks (optional). |
| `maxweight` | f64 on links | Weight limit, t (OSM maxweight), for trucks (optional). |
| `maxheight` | f64 on links | Height limit, m (OSM maxheight), for trucks (optional). |
| `open` | u8 on links | 1 where the link is open now (from an infrastructure model; unconnected: all open). Closed links carry nothing, and zones connect to the nearest open roads. |
| `population` | f64 on zones | Residents (from population). |
| `jobs` | f64 on zones | Jobs (from employment). |
| `car_share` | f64 on zones | Share of those travelling to work who drive (Census G62: car as driver ÷ those who travelled). |

## Outputs

| Port | Carries | |
|---|---|---|
| `flow` | f64 on links | Vehicles per hour in the peak, in the link's busier direction. |
| `link_time` | f64 on links | Minutes to travel the link in the peak, in its busier direction. |
| `link_times` | \[f64; 2\] on links | Minutes to travel the link in the peak, forwards (from → to) and back: for accessibility. |
| `vc_ratio` | f64 on links | Flow ÷ capacity. |
| `commute_time` | f64 on zones | Mean car commute from the zone, minutes. |
| `car_trips` | f64 on zones | Peak-hour car commuters leaving the zone. |
| `daily_vkt` | f64 on global | Vehicle-kilometres a day. |
| `peak_vht` | f64 on global | Vehicle-hours in the peak hour. |
| `congestion` | f64 on global | Peak travel time ÷ free-flow travel time, over all trips. |
| `mean_commute` | f64 on global | Mean car commute, minutes. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `beta` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.06 | How fast destinations further away lose trips. (1/min) |
| `bpr_alpha` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | BPR delay coefficient (Bureau of Public Roads 1964). |
| `bpr_power` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | BPR exponent. |
| `car_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.65 | Share driving when `car_share` isn't connected (Greater Melbourne 2021 Census: about two in three commuters drove). |
| `connector_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Speed between a zone's centre and the network. (km/h) |
| `connectors` | 3 | Network nodes each zone connects to (its nearest); trips use the quickest. |
| `employment_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.49 | Employed people per resident (Greater Melbourne 2021: 2.4 million employed of 4.9 million). |
| `gap` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0001 | Relative gap Algorithm B stops at: travel time on the flows over what it would be if everyone took a shortest path, less one. |
| `gateway_after` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Zones whose nearest node is further than this are outside the study area: their trips leave and enter at gateways, the dead ends where the network's roads were cut at its edge (0: no gateways, every zone joins its nearest nodes). (m) |
| `gateway_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | Speed from a zone outside the study area to its gateway, in a straight line: the time beyond the area, approximated. (km/h) |
| `iterations` | 8 | Most passes per step (Algorithm B; after the first year it usually needs one), or iterations (Frank–Wolfe). |
| `jobs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5000 | Jobs per zone when `jobs` isn't connected. (jobs) |
| `max_delay` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Most a link's time can grow over free flow (× free-flow time). Beyond it, traffic would spread out of the peak hour or onto streets the network leaves out. |
| `method` | `algorithm_b` | How flows reach equilibrium: `algorithm_b` (Dial 2006: flows by origin on bushes, kept from step to step, until the relative gap is below `gap`), or `frank_wolfe` (all-or-nothing loads averaged, `iterations` times, as in 0.1). One of `algorithm_b`, `frank_wolfe`. |
| `peak_hour_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Peak hour's share of a day's traffic (the planning K factor, about 0.1). |
| `peak_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.35 | Share of a day's commuters driving in the peak hour. |
| `population` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10000 | Residents per zone when `population` isn't connected. (people) |
| `road_classes` | see the app | Default free-flow speed (km/h), lanes (both directions of a two-way road) and capacity per lane (vehicles/h) by road class, for links without their own: `class = km/h, lanes, vehicles/h` separated by ';', '\*' for the rest; a `_link` without its own takes its road's. Default: OSM highway classes with Austroads' planning capacities. |
| `speed_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Free-flow speed ÷ speed limit (signals and turns). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `travel_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Share of the employed who travel to work on a working day (Census 2016, before working at home spread: about 85%; 2021, in lockdown: about 60%). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
