---
title: "Facility planning"
description: "Opens facilities where those in service stay short: when they are full on average, or the demand no facility within reach takes reaches a share of a new one's capacity, for long enough, it commits…"
editUrl: false
---

`planning/facilities`

Opens facilities where those in service stay short: when they are full on average, or the demand no facility within reach takes reaches a share of a new one's capacity, for long enough, it commits the candidate site with the most unmet demand near it (times its site score), which opens after a lead time, at a capital cost. Candidate sites are facilities not yet scheduled (`opened` 9999 or more), as proposed roads are for road investment; dated facilities follow their dates. Optionally closes facilities that stay little used. Connect its `in_service` to access to facilities, and their use and unmet demand back to it, delayed.

## How it works

Opens candidate sites where the facilities in service stay short (full on average, or unmet demand at a share of a candidate's capacity, for `persist` years), the candidate with most unmet demand near it × `site_score` first, after `lead_time`, its capital from the public purse. Closures of little-used facilities optionally.

## Inputs

| Port | Carries | |
|---|---|---|
| `facilities` | facility layer | Facilities (points): open, dated and candidate sites. |
| `global` | global layer | Run-wide values. |
| `use` | f64 on facilities | Demand each facility takes (from access to facilities; delayed). |
| `capacity` | f64 on facilities | Each facility's capacity (0: none; missing: the node's `capacity`). |
| `unmet_nearby` | f64 on facilities | Unmet demand within reach of each site (from access to facilities; delayed). |
| `site_score` | f64 on facilities | How suitable each candidate site is (land available, its cost), multiplying the unmet demand near it. |
| `type` | category on facilities | Each facility's type, for `facility_type`. |
| `opened` | f64 on facilities | Year each facility opened (decimal; missing: open from the start; 9999 or more: a candidate site). |
| `closed` | f64 on facilities | Year each facility closed (decimal; missing: never). |
| `unmet` | f64 on global | Demand no facility within reach takes (from access to facilities' `unmet_total`; delayed). |
| `group` | category on facilities | With `unmet_from` nearby: what each site serves (a school's type, say). Capacity committed and not yet open counts against a candidate's shortfall only if it serves the same and is within `nearby_radius`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `in_service` | u8 on facilities | 1 where the facility is in service now (to access to facilities). |
| `built` | f64 on facilities | Year the planner opened the facility (missing: not opened by it). |
| `opened_now` | f64 on global | Facilities the planner opened this step. |
| `committed_now` | f64 on global | Facilities the planner committed this step (opening after the lead time). |
| `closed_now` | f64 on global | Facilities the planner closed this step. |
| `capital_cost` | f64 on global | Capital committed this step to new facilities. |
| `utilisation` | f64 on global | Use ÷ capacity of the facilities in service (of the type, with a capacity). |
| `public` | f64 on global | The public purse: money spent from it less money collected, in the graph's currency. |
| `capital` | f64 on global | Capital spent, in the graph's currency. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `capacity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | A facility's capacity where `capacity` isn't connected or is missing (0: none known, which never counts as short by use). |
| `capital_cost` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Capital cost of a facility, committed when it is. ($) |
| `capital_cost_per_unit` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Capital cost per unit of capacity, added to `capital_cost`. ($) |
| `close_after` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Years of little use before it closes (closures). (yr) |
| `close_below` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Use ÷ capacity under which a facility is little used (closures). |
| `closures` | off | Close facilities in service whose use stays below `close_below` of their capacity for `close_after` years. |
| `facility_type` |  | Only facilities of this type (by `type`; case ignored). Empty: every facility. |
| `function` | `09 education` | What the money is for, by COFOG division (for public finance). One of `01 general public services`, `02 defence`, `03 public order and safety`, `04 economic affairs`, `05 environmental protection`, `06 housing and community amenities`, `07 health`, `08 recreation, culture and religion`, `09 education`, `10 social protection`. |
| `lead_time` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Years from commitment to opening (planning, land, building). (yr) |
| `nearby_radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | With `unmet_from` nearby: how far committed capacity counts against a candidate's shortfall (straight line between sites; as far as its shortfall is counted, the schools' `radius`). (km) |
| `per_year` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Most facilities committed a year. |
| `persist` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | How long a shortage lasts before a facility is committed. (yr) |
| `start` |  | The date the run starts, for facilities' dates, if not the run's (a date or a decimal year). Empty: the run's. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `unmet_from` | `region` | The unmet demand `unmet_trigger` reads: the region's (`unmet`), or that near the candidate considered (`unmet_nearby`), so a shortage counts only where a candidate site would serve it (schools by level, say). One of `region`, `nearby`. |
| `unmet_trigger` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Short when the unmet demand, less capacity committed and not yet open, reaches this share of the best candidate's capacity. |
| `use_trigger` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.95 | Short when the facilities in service are this full on average (use ÷ capacity), counting capacity committed and not yet open. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
