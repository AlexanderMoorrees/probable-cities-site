---
title: "Accessibility (gravity, to other zones)"
description: "Opportunities on another layer that each zone can reach over the road network, discounted by travel time: jobs in every SA2 of the metropolitan area from a city's SA1s, say, or in every US tract from…"
editUrl: false
---

`accessibility/gravity_to`

Opportunities on another layer that each zone can reach over the road network, discounted by travel time: jobs in every SA2 of the metropolitan area from a city's SA1s, say, or in every US tract from a city's block groups. Uses congested link times from traffic when connected; on a network that doesn't change, travel times are found once and each step only sums the opportunities.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `destinations` | layer | Zones holding the opportunities (e.g. the metropolitan area's SA2s, or US tracts). |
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
| `opportunities` | f64 on destinations | What can be reached in each zone: jobs (from employment) or residents (from population). |
| `link_times` | \[f64; 2\] on links | Minutes to travel each link now, forwards and back (from traffic). Unconnected or missing: free flow at the speed limits. |

## Outputs

| Port | Carries | |
|---|---|---|
| `accessibility` | f64 on zones | Opportunities reachable, discounted by time. |
| `relative_accessibility` | f64 on zones | Accessibility ÷ the mean over zones. |
| `mean_time` | f64 on zones | Mean minutes to the opportunities, weighted by them. |
| `mean_accessibility` | f64 on global | Mean accessibility over zones. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `connector_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Speed between a zone's centre and the network. (km/h) |
| `connectors` | 3 | Network nodes each zone connects to (its nearest); trips use the quickest. |
| `cycle_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Cycling speed (mode `cycle`). (km/h) |
| `decay` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | How fast opportunities count less with travel time (0.08: half as much 9 minutes further; commuting studies find 0.05–0.1). (1/min) |
| `gateway_after` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Zones whose nearest node is further than this are outside the study area: their trips leave and enter at gateways, the dead ends where the network's roads were cut at its edge (0: no gateways, every zone joins its nearest nodes). (m) |
| `gateway_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | Speed from a zone outside the study area to its gateway, in a straight line: the time beyond the area, approximated. (km/h) |
| `mode` | `car` | Who travels: cars (speed limits and one-way streets), people walking or cycling on the network (at their own speed, off motorways), or trucks (as cars, off links closed to heavy vehicles or with weight or height limits below the truck's). One of `car`, `walk`, `cycle`, `truck`. |
| `road_classes` | see the app | Default free-flow speed (km/h), lanes (both directions of a two-way road) and capacity per lane (vehicles/h) by road class, for links without their own: `class = km/h, lanes, vehicles/h` separated by ';', '\*' for the rest; a `_link` without its own takes its road's. Default: OSM highway classes with Austroads' planning capacities. |
| `speed_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Free-flow speed ÷ speed limit (signals and turns). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `truck_height` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4.3 | Truck height, against OSM maxheight (mode `truck`). (m) |
| `truck_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Laden truck weight, against OSM maxweight (mode `truck`). (t) |
| `walk_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4.8 | Walking speed (mode `walk`). (km/h) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
