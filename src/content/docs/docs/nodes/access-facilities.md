---
title: "Access to facilities"
description: "Demand by zone (children of school age, people needing a doctor, households, spending) allocated to facilities over the road network: to the nearest within the threshold, by Huff's shares (attraction…"
editUrl: false
---

`access/facilities`

Demand by zone (children of school age, people needing a doctor, households, spending) allocated to facilities over the road network: to the nearest within the threshold, by Huff's shares (attraction discounted by time), or as the enhanced two-step floating catchment measure (E2SFCA). With capacities limiting, nearer demand goes first (nearest) or full facilities turn away the same share of everyone's (Huff), and what they turn away goes to the next best with room; what no facility within reach takes is unmet. Writes each facility's use, each zone's demand served and unmet, minutes to the nearest facility, the access ratio (capacity per person within reach, weighted by time bands) and the unmet demand near every site, candidates too, for facility planning. Facilities are in service by their dates (opened, closed) or a planner's flag.

## How it works

Demand by zone allocated to facilities over the road network: `nearest` (with `limited` capacities, nearer demand first, the rest to the next nearest with room), `huff` (attraction × exp(−decay × minutes), full facilities turning demand away to the next best) or `catchment` (the enhanced two-step floating catchment measure, Luo and Qi 2009's bands by default). Writes use and utilisation by facility, demand served and unmet by zone, minutes to the nearest, the access ratio (× `per`), and the unmet demand near every site. Facilities in service by their dates (`opened`, `closed`; 9999 a candidate) or a planner's `in_service`; `facility_type` filters by `type`.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones whose demand the facilities serve (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `facilities` | facility layer | Facilities (points): schools, clinics, hospitals, libraries; open, dated or candidate sites. |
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
| `demand` | f64 on zones | Demand in each zone: people of an age, households or spending, in the units of the facilities' capacities. |
| `capacity` | f64 on facilities | Each facility's capacity (places, beds, practitioners; 0: none, so not in service). Missing: the node's `capacity`. |
| `attraction` | f64 on facilities | Each facility's attraction for Huff's shares (floor space, say). Missing: its capacity to the power `attraction_power`, or 1 without a limit. |
| `type` | category on facilities | Each facility's type, for `facility_type`. |
| `opened` | f64 on facilities | Year each facility opened (decimal; missing: open from the start; 9999 or more: a candidate site, not in service). |
| `closed` | f64 on facilities | Year each facility closed (decimal; missing: never). |
| `in_service` | u8 on facilities | 1 where a facility is in service (from facility planning; delayed). Connected: dates aren't read. |
| `link_times` | \[f64; 2\] on links | Minutes to travel each link now, forwards and back (from traffic). Unconnected or missing: free flow at the speed limits. |

## Outputs

| Port | Carries | |
|---|---|---|
| `use` | f64 on facilities | Demand each facility takes (catchment: the demand within its catchment, weighted by time). |
| `utilisation` | f64 on facilities | Use ÷ capacity (missing: no limit or not in service). |
| `ratio` | f64 on facilities | Capacity per demand within each facility's catchment, weighted by time, × `per` (missing: not in service or no demand). |
| `unmet_nearby` | f64 on facilities | Unmet demand within reach of each site, weighted by time, in service or not: where a new facility would serve most. |
| `open_now` | f64 on facilities | 1 where the facility is in service now. |
| `served` | f64 on zones | Demand placed at a facility. |
| `unmet` | f64 on zones | Demand no facility within reach takes. |
| `access` | f64 on zones | The access ratio (E2SFCA): capacity per demand of the facilities within reach, weighted by time, × `per`. |
| `time` | f64 on zones | Minutes to the nearest facility in service (missing: none within the threshold). |
| `mean_time` | f64 on zones | Mean minutes to the facilities the demand placed uses. |
| `served_total` | f64 on global | Demand placed, everywhere. |
| `unmet_total` | f64 on global | Demand not placed, everywhere. |
| `mean_time_all` | f64 on global | Mean minutes travelled by the demand placed. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `attraction_power` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Huff's power on attraction: capacity to this power where `attraction` isn't connected. |
| `bands` | `10 = 1, 20 = 0.68, 30 = 0.22` | Weights of time bands for the catchment measure and the unmet demand near sites: `minutes = weight` up to each band's end, separated by commas; the last weight holds to the threshold. Empty: every time within the threshold weighs 1 (the two-step measure). |
| `capacity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | A facility's capacity where `capacity` isn't connected or is missing (0: no limit; such facilities count as the mean of those with a capacity in the access ratio and Huff's attraction, or as one each if none has). |
| `connector_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Speed between a zone's centre, or a facility, and the network. (km/h) |
| `connectors` | 3 | Network nodes each zone and facility connects to (its nearest); trips use the quickest. |
| `cycle_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Cycling speed (mode `cycle`). (km/h) |
| `decay` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | How fast Huff's shares fall with travel time (half as much 7 minutes further). (1/min) |
| `facility_type` |  | Only facilities of this type (by `type`; case ignored). Empty: every facility. |
| `gateway_after` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Zones whose nearest node is further than this are outside the study area: their trips leave and enter at gateways, the dead ends where the network's roads were cut at its edge (0: no gateways, every zone joins its nearest nodes). (m) |
| `gateway_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | Speed from a zone outside the study area to its gateway, in a straight line: the time beyond the area, approximated. (km/h) |
| `limited` | on | Facilities take no more than their capacity, turning the rest away to the next best (off: use may exceed capacity). |
| `method` | `nearest` | How demand is allocated: to the nearest facility in service (with capacities limiting, nearer demand first and the rest to the next nearest with room); by Huff's shares, attraction discounted by time; or the enhanced two-step catchment measure, use being the demand within each catchment weighted by time. One of `nearest`, `huff`, `catchment`. |
| `mode` | `car` | Who travels: cars (speed limits and one-way streets), people walking or cycling on the network (at their own speed, off motorways), or trucks (as cars, off links closed to heavy vehicles or with weight or height limits below the truck's). One of `car`, `walk`, `cycle`, `truck`. |
| `per` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Access ratios per this many units of demand (1,000 for doctors per 1,000 people). |
| `road_classes` | see the app | Default free-flow speed (km/h), lanes (both directions of a two-way road) and capacity per lane (vehicles/h) by road class, for links without their own: `class = km/h, lanes, vehicles/h` separated by ';', '\*' for the rest; a `_link` without its own takes its road's. Default: OSM highway classes with Austroads' planning capacities. |
| `speed_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Free-flow speed ÷ speed limit (signals and turns). |
| `start` |  | The date the run starts, for facilities' dates, if not the run's (a date or a decimal year). Empty: the run's. |
| `threshold` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | The longest trip to a facility: beyond it, a facility is out of reach (the catchment). (min) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `truck_height` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4.3 | Truck height, against OSM maxheight (mode `truck`). (m) |
| `truck_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Laden truck weight, against OSM maxweight (mode `truck`). (t) |
| `walk_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4.8 | Walking speed (mode `walk`). (km/h) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
