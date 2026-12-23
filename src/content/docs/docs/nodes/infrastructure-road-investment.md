---
title: "Infrastructure (road investment)"
description: "Builds roads where congestion is worst for the money: links with dates follow them, and links not yet scheduled (proposed roads, 'opened' 9999 or more) are candidate projects (connected candidate…"
editUrl: false
---

`infrastructure/road_investment`

Builds roads where congestion is worst for the money: links with dates follow them, and links not yet scheduled (proposed roads, `opened` 9999 or more) are candidate projects (connected candidate links form one). Each year, while the budget allows, it commits the project with the most congestion relief per dollar (congested kilometres of open road nearby), which opens after a lead time for building it.

## How it works

Which links of the network are open each year, as `open` (1 or 0 on links) for traffic's and accessibility's `open` input; closed links carry nothing, cost infinity in routing, and output NaN times, and zones whose connections close reconnect to the nearest nodes still on the main open network. Both read `opened` and `closed` on links (decimal calendar years: 2015.5 is mid-2015; network/from_lines carries them from the lines) against the run's year, its start (the run calendar's, or the node's own `start`: 2021, 2011.5 for a backcast from the 2011 Census) plus the years simulated. A missing `opened` means open from the start, a missing `closed` never closed, and `opened` of 9999 or more not scheduled. Outputs `open_km` and `opened_km` (this step's). **Schedule** follows the dates: a backcast's observed history (an OpenStreetMap history import with `opened_since`) or committed projects (`planned` roads with opening dates). **Road investment** also builds unscheduled links: connected candidate links form a project (at a junction with an existing road only where one continues the other within 45° of straight, so a proposal crossing a road is one project but two meeting an intersection are two); each year `budget` ($1 billion) accrues, and while it lasts the project with the most relief per dollar is committed, relief being congestion over `vc_threshold` (from traffic's delayed `vc_ratio`) × km on open links within `catchment` (3 km), not already claimed by a project committed but not yet open, and cost km × lanes (2 if untagged) × `cost_per_lane_km` ($30 million); it opens `lead_time` (5 years) later. Outputs also `committed` (links of projects building), `projects_committed` and the money left (`budget`).

## Inputs

| Port | Carries | |
|---|---|---|
| `links` | layer | Network links (from 'Network from lines'). |
| `global` | global layer | Run-wide values. |
| `opened` | f64 on links | Year each link opens (decimal: 2015.5 is mid-2015). Missing: open from the start; 9999 or more (or infinite): not scheduled, a candidate for an investment model. |
| `closed` | f64 on links | Year each link closes (missing: never), e.g. a road replaced by a realigned one. |
| `length` | f64 on links | Link length, m (for the kilometres open). |
| `from` | u32 on links | Start node of each link (projects are candidate links joined at nodes). |
| `to` | u32 on links | End node of each link. |
| `lanes` | f64 on links | Lanes (missing: 2), for a project's cost. |
| `vc_ratio` | f64 on links | Peak flow ÷ capacity (traffic's vc\_ratio; delayed). |

## Outputs

| Port | Carries | |
|---|---|---|
| `open` | u8 on links | 1 where the link is open now: connect to traffic's and accessibility's `open`. |
| `open_km` | f64 on global | Kilometres of link open. |
| `opened_km` | f64 on global | Kilometres of link opened this step. |
| `committed` | u8 on links | 1 on links of projects committed but not yet open. |
| `projects_committed` | f64 on global | Projects committed this step. |
| `budget` | f64 on global | Money left to spend, $. |
| `public` | f64 on global | The public purse: money spent from it less money collected, in the graph's currency. |
| `capital` | f64 on global | Capital spent, in the graph's currency. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `budget` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000000000 | Money a year for new roads (Victoria spent several billion dollars a year on major road projects in the late 2010s; this is for proposed projects only). ($/yr) |
| `catchment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3000 | Distance within which congested roads count towards a project's relief. (m) |
| `cost_per_lane_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30000000 | Cost of a lane-kilometre of new road (urban arterials and motorways in Australia: about $10–60 million, more in tunnels). ($) |
| `function` | `04 economic affairs` | What the money is for, by COFOG division (for public finance). One of `01 general public services`, `02 defence`, `03 public order and safety`, `04 economic affairs`, `05 environmental protection`, `06 housing and community amenities`, `07 health`, `08 recreation, culture and religion`, `09 education`, `10 social protection`. |
| `lead_time` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | Years from committing a project to opening it. (yr) |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for links' opening and closing dates (2011.5 for mid-2011, when the 2011 Census was taken). Empty: the run's. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `vc_threshold` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Flow ÷ capacity above which a road counts as congested. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
