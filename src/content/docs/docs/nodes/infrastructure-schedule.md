---
title: "Infrastructure (schedule)"
description: "Opens and closes the network's links at given dates: a backcast's observed history (from an OpenStreetMap history import's 'opened'), or committed projects with their opening years."
editUrl: false
---

`infrastructure/schedule`

Opens and closes the network's links at given dates: a backcast's observed history (from an OpenStreetMap history import's `opened`), or committed projects with their opening years.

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

## Outputs

| Port | Carries | |
|---|---|---|
| `open` | u8 on links | 1 where the link is open now: connect to traffic's and accessibility's `open`. |
| `open_km` | f64 on global | Kilometres of link open. |
| `opened_km` | f64 on global | Kilometres of link opened this step. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for links' opening and closing dates (2011.5 for mid-2011, when the 2011 Census was taken). Empty: the run's. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
