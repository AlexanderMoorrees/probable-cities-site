---
title: "Traffic (mesoscopic)"
description: "A day of car trips on the road network, vehicle by vehicle: each link a queue with its free-flow time, capacity and room for vehicles, so queues form and spill back."
editUrl: false
---

`traffic/mesoscopic`

A day of car trips on the road network, vehicle by vehicle: each link a queue with its free-flow time, capacity and room for vehicles, so queues form and spill back. Trips are routed on the times of the hour they leave in, and over a day's rounds a share is routed again on the times the round before had. A sample of trips stands for everyone. Gives link flows by hour, congested times, each trip's time and distance, vehicle-kilometres and hours. The same on any number of threads.

## How it works

A day of car trips (a `trips` layer of lines, with `departure` and `car`), and trucks (`trucks`, legs of freight tours), on the network vehicle by vehicle: each link between junctions is a queue that lets a vehicle out after its free-flow time, no sooner than its headway after the one before (3,600 ÷ capacity seconds; a truck takes `truck_size` 2.5 headways), into a link with room (length × lanes ÷ `space` 7.5 m), waiting no longer than `stuck` (600 s). Trips join the nearest junction at each end and are routed on the times of the hours they leave in (`route_hours`); over `rounds` (5) a share (`replan_share`, 20%) is routed again on the round before's times. A sample of trips stands for everyone: links let the sample's share through and hold that share, flows and totals are scaled up, and a quiet link lets `burst` vehicles out together (automatic: 1 ÷ √sample at a quarter or less, else 1). Outputs on links `flow` (a day, busier direction), `peak_flow`, `hourly_flow` (24), `link_time` and `link_times` (minutes in `peak_hour`, 8:00–9:00); on trips `travel_time`, `arrival` and `distance`; and vehicle- and truck-km, vehicle-hours, the mean trip, delay (time ÷ free-flow time), trips not routed or not arrived, and `settling` (how much the mean trip moved in the last round). Interactive runs record up to `record` vehicles (10,000) for playback.

## Inputs

| Port | Carries | |
|---|---|---|
| `trips` | layer | Trips: lines from origin to destination (from 'Activity plans'), each joined to the nearest junction at either end. A sample stands for everyone. |
| `trucks` | layer | Trucks' trips, as lines from stop to stop (from 'Freight tours'): driven with the trips, each truck `truck_size` cars long. A sample of the trips takes the same share of them. |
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
| `departure` | f64 on trips | Seconds after midnight each trip leaves (unconnected: spread over a weekday, peaking at 8:00 and 16:00). |
| `car` | f64 on trips | 1 where the trip is made by car, 0 where not (from mode choice; unconnected: every trip). |
| `truck_departure` | f64 on trucks | Seconds after midnight each truck trip leaves (unconnected: the weekday profile). |

## Outputs

| Port | Carries | |
|---|---|---|
| `flow` | f64 on links | Vehicles a day, in the link's busier direction. |
| `peak_flow` | f64 on links | Vehicles in the link's busiest hour, in the busier direction. |
| `hourly_flow` | \[f64; 24\] on links | Vehicles entering the link in each hour of the day, both directions together. |
| `link_time` | f64 on links | Minutes to travel the link in the peak hour (`peak_hour`), in its busier direction. |
| `link_times` | \[f64; 2\] on links | Minutes to travel the link in the peak hour, forwards (from → to) and back: for accessibility. |
| `travel_time` | f64 on trips | Minutes on the road (car trips that arrived; missing otherwise). |
| `arrival` | f64 on trips | Seconds after midnight the trip arrived (missing as for travel\_time). |
| `distance` | f64 on trips | Kilometres driven. |
| `vkt` | f64 on global | Vehicle-kilometres in the day. |
| `vht` | f64 on global | Vehicle-hours in the day. |
| `mean_trip` | f64 on global | Mean car trip, minutes. |
| `delay` | f64 on global | Time on the roads ÷ the same routes' free-flow time. |
| `unrouted` | f64 on global | Car trips with no route (no open road joins their ends) or still on the road at the end. |
| `truck_vkt` | f64 on global | Truck-kilometres in the day. |
| `truck_mean_trip` | f64 on global | Mean truck trip, minutes. |
| `settling` | f64 on global | How much the mean trip changed in the last round, as a share: small when routes and times have settled. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `burst` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Vehicles that may leave a link together after it has been quiet, before each waits its headway. 0: automatic, 1 ÷ √sample for a sample of a quarter or less (a sample's few vehicles would otherwise each wait as long as the many they stand for take to pass), and 1 otherwise. |
| `peak_hour` | 8 | The hour link\_time and link\_times are for (8: 8:00 to 9:00). |
| `record` | 10000 | Vehicles whose way through the day is recorded for playback in the app (none in batches). |
| `replan_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Share of trips routed again in each round after the first. |
| `road_classes` | see the app | Default free-flow speed (km/h), lanes (both directions of a two-way road) and capacity per lane (vehicles/h) by road class, for links without their own: `class = km/h, lanes, vehicles/h` separated by ';', '\*' for the rest; a `_link` without its own takes its road's. Default: OSM highway classes with Austroads' planning capacities. |
| `rounds` | 5 | Rounds of the day: the first on free-flow routes, each after with a share of trips routed again. |
| `route_hours` | 1 | Hours of the day each set of routing times covers: trips are routed on the times of the hours they leave in. |
| `sample_every` | 1 | Run on one step in every this many, standing for all of them (a representative period: a sample day for each month, say); 1 runs every step. Readers taking sums or means over longer steps count the sampled step's outputs this many times. |
| `sample_varies` | off | Which step of each period is sampled varies between replications (otherwise it is the first). |
| `space` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 7.5 | Road length each vehicle takes in a queue, per lane. (m) |
| `speed_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Free-flow speed ÷ speed limit (signals and turns). |
| `stuck` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 600 | Seconds a vehicle waits for room on the next link before moving on regardless (so a network can't lock up). (s) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `truck_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2.5 | A truck's length in cars, for the headways it takes (passenger car equivalents). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
