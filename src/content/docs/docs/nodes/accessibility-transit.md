---
title: "Accessibility (public transport)"
description: "Opportunities each zone can reach by public transport, discounted by travel time and averaged over departures in a time window: walking to a stop, riding the timetable (from a GTFS timetable)…"
editUrl: false
---

`accessibility/transit`

Opportunities each zone can reach by public transport, discounted by travel time and averaged over departures in a time window: walking to a stop, riding the timetable (from a GTFS timetable), changing on foot, and walking from a stop at the other end, or walking all the way where that's quicker. Times are found once (the timetable doesn't change during a run); each step only sums the opportunities.

## How it works

Σ_j O_j × the mean over departures of exp(−`decay` × t_ijk) (`decay` 0.05 per minute): opportunities reachable by public transport, t_ijk being the minutes from zone i to zone j leaving at departure k, every `every` minutes (10) from `depart_from` to `depart_until` (7:00 to 9:00). A journey walks to a stop within `walk_max` (1 km, straight line × `walk_detour` 1.3, at `walk_speed` 4.8 km/h; a zone with no stop that near walks to its nearest), rides the timetable with up to `rides` trips (4), changing on foot between stops within `change_walk` (250 m, plus `change_time` 60 s; platforms of one station at least two minutes apart), and walks from a stop near j; or walks all the way where that's quicker and within `walk_max`. A zone to itself is a walk across half its width. Routing is RAPTOR (Delling, Pajor and Werneck 2012) on one day of a GTFS timetable ([`import/gtfs`](../../nodes/import-gtfs/)); averaging over departures counts waiting and how often services run. Journeys over `max_minutes` (120) don't count. Outputs: `accessibility`, `relative_accessibility`, `mean_time` (to the opportunities reachable) and `reachable` (the share of opportunities reachable within `max_minutes`, averaged over departures), and the mean accessibility. The timetable doesn't change in a run, so times are found once, when the graph is prepared, and shared by every replication, kept only for the pairs of zones some departure reaches: Walks start at zone centres, so zones should be small (SA1s or grid cells of a few hundred metres) for walking to stops to mean much.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (small census areas (SA1s, US block groups, England's output areas) or small grid cells: walks to stops start at their centres). |
| `stops` | layer | Stops (from a GTFS timetable), in the zones' coordinate system. |
| `connections` | layer | Rides from stop to stop (from a GTFS timetable). |
| `global` | global layer | Run-wide values. |
| `trip` | u32 on connections | The trip of each ride. |
| `from` | u32 on connections | Stop each ride leaves (row in `stops`). |
| `to` | u32 on connections | Stop each ride arrives at. |
| `departure` | u32 on connections | Departure, seconds after midnight. |
| `arrival` | u32 on connections | Arrival, seconds after midnight. |
| `station` | u32 on stops | Station of each stop, shared by its platforms (unconnected: every stop on its own). |
| `opportunities` | f64 on zones | What can be reached in each zone: jobs (from employment) or residents (from population). |

## Outputs

| Port | Carries | |
|---|---|---|
| `accessibility` | f64 on zones | Opportunities reachable, discounted by time and averaged over departures. |
| `relative_accessibility` | f64 on zones | Accessibility ÷ the mean over zones. |
| `mean_time` | f64 on zones | Mean minutes to the opportunities reachable, weighted by them. |
| `reachable` | f64 on zones | Share of the opportunities reachable within the longest time, averaged over departures. |
| `mean_accessibility` | f64 on global | Mean accessibility over zones. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `change_time` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | Time added to each change on foot (platforms of one station take at least two minutes). (s) |
| `change_walk` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 250 | Furthest walk between stops to change. (m) |
| `decay` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | How fast opportunities count less with travel time (0.05: half as much 14 minutes further). (1/min) |
| `depart_from` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 7 | Start of the departure window (hours after midnight). (h) |
| `depart_until` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9 | End of the departure window. (h) |
| `every` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Minutes between departures in the window. (min) |
| `max_minutes` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 120 | Longest journey counted; zones further away aren't reachable. (min) |
| `rides` | 4 | Most rides in a journey (one more than the changes). |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `walk_detour` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.3 | Walking distance ÷ straight-line distance. |
| `walk_max` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Furthest walk to or from a stop, in a straight line (a zone with no stop that near walks to its nearest), and the furthest walked all the way. (m) |
| `walk_speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4.8 | Walking speed. (km/h) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
