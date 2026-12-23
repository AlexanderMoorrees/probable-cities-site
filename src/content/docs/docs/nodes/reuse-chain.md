---
title: "Reuse chain"
description: "Reclaimed material from deconstruction to new work: lots of each kind and size (timber's framing, floorboards and sections) collected from sites, stored and processed at facilities, graded, listed…"
editUrl: false
---

`reuse/chain`

Reclaimed material from deconstruction to new work: lots of each kind and size (timber's framing, floorboards and sections) collected from sites, stored and processed at facilities, graded, listed and matched to projects within reach whose owners would use them, accepted by designers and certifiers, and installed (counting as supplied). Every tonne is in the ledger; what's lost (no room, not collected, offcuts, failed grading, kept too long) goes to downcycling or landfill, and some is sold beyond the area. Each stage reports tonnes held, lots waiting, use of capacity, waits and losses: where the bottleneck is.

## How it works

What a project's `salvaged` stock receives becomes lots (a layer it makes), one per kind and size, collected in one consignment per site by `collectors` (2) in `collect_days` (2) plus the drive, to the nearest open facility (the `facilities` layer: `storage` in tonnes for the area's material and `processors`, `opens`) whose storage, counting what's on its way, holds each lot, else lost for want of room; a consignment left on site longer than `site_wait` (1 month) is thrown out, and pieces shorter than the kinds' `shortest_reused` size (medium, 1.2 m, for timber) go to downcycling once collected. At the facility a lot is processed (the kind's hours a tonne at `hours_a_day`, losing its offcuts), graded by `testers` (1; half a day a lot and half a day a tonne) where `certification` asks (`graded`: structural kinds; `none`: nothing, and ungraded structural lots are accepted at `accept_ungraded`; `engineer`: graded and an engineer's `engineer_days` more), failing lots leaving; then listed. Each month listed lots are matched to projects that need their kind and size, nearest first (in approval, or before `window`, half, of their works are done, within `max_km` 40 km, whose owners would use the kind and find the listing, `reach` 0.5: drawn once per project and kind; a `reused_content` requirement makes every new building take that share), accepted by designers and certifiers (`accept_days` 10; `accept_graded` 0.9) or sent back, and delivered and installed in the project's deliveries. Part of what's listed sells for reuse beyond the area each month, at each kind's `sells_months` (times `market`), and what's kept longer than its kind keeps is written off. Losses go to downcycling at the share `recovery` recycles of wood, else landfill; what's sold to a boundary account. Each stage (collection, storage, testing, matching, acceptance, installation) reports tonnes held, lots waiting, use of its capacity, mean wait and tonnes lost, losses by cause (no room, not collected, too short, offcuts, failed, kept too long), and `bottleneck` names the congested stage under most pressure each step: a stage losing material for want of capacity, or with its servers `busy` (0.8 of the step) and a queue; its pressure is the tonnes queued over the step plus the tonnes lost (−1: none congested, so what's recovered or what's wanted limits reuse). `storage_scale` multiplies every facility's storage, for experiments.

## Inputs

| Port | Carries | |
|---|---|---|
| `projects` | project layer | Construction projects' projects (their rows come and go). |
| `facilities` | facility layer | Facilities that store and process reclaimed material (points): yards and hubs, existing or planned. |
| `global` | global layer | Run-wide values. |
| `stage` | u8 on projects | Its stage (construction projects': 0 approval, 1 demolition, 2 works, 3 done, 4 deconstruction). |
| `needs_left` | \[f64; 8\] on projects | Tonnes of each material it still needs. |
| `progress` | f64 on projects | Share of its works done. |
| `project_type` | u8 on projects | RASMI use type of what it builds (0 RS, 1 RM, 2 NR). |
| `project_structure` | u8 on projects | Its structure (0 C, 1 M, 2 S, 3 T). |
| `cleared_type` | u8 on projects | RASMI use type of what it cleared (255: none). |
| `cleared_structure` | u8 on projects | Its structure. |
| `cleared_built` | f64 on projects | The year it was built. |
| `project_kind` | u8 on projects | 0 a new building, 1 a refit. |
| `method` | u8 on projects | 1 where it deconstructed (or stripped out), 0 where it demolished: how its material came out. |
| `salvaged` | \[f64; 8\] on projects | What deconstruction recovered on each site, collected from here. |
| `delivered` | \[f64; 8\] on projects | What's delivered to each site, where reclaimed material is installed. |
| `storage` | f64 on facilities | Tonnes of reclaimed material it can hold for the area (0: closed). |
| `processors` | f64 on facilities | Lots it processes at once (its crews; 0: closed). |
| `opens` | f64 on facilities | The year it opens (missing: open from the start). |
| `testers` | f64 on global | Lots graded at once (graders and labs available to the area; unconnected: `testers`). |
| `reach` | f64 on global | Share of willing projects that find what's listed (the marketplace's reach; unconnected: `reach`). |
| `reused_content` | f64 on global | Share of a new building's material of these kinds that must be reclaimed, where it can be had (unconnected: `reused_content`). |
| `recovery` | \[f64; 8\] on global | Share of each material's waste recycled ('Waste recovery''s): what's lost is downcycled at this share, else landfilled. |

## Outputs

| Port | Carries | |
|---|---|---|
| `lots` | layer | Lots of reclaimed material in the chain, at the site they came from. |
| `lot_kind` | category on lots | Its kind. |
| `lot_size` | category on lots | Its size class. |
| `lot_stage` | u8 on lots | Where it is: 0 collection, 1 storage and processing, 2 testing, 3 listed, 4 acceptance, 5 installation. |
| `grade` | u8 on lots | 0 not graded, 1 structural, 2 non-structural only. |
| `facility` | f64 on lots | The facility it is at or going to (row; missing: none). |
| `recovered` | f64 on lots | When it was recovered (year). |
| `held` | \[f64; 8\] on lots | Tonnes of material in each lot. |
| `downcycled` | \[f64; 8\] on global | Downcycled beyond the area (mulch, particleboard, energy): what was lost and recycled. |
| `landfilled` | \[f64; 8\] on global | Landfilled: what was lost and not recycled. |
| `sold` | \[f64; 8\] on global | Sold for reuse beyond the area. |
| `facility_held_t` | f64 on facilities | Tonnes held at each facility now. |
| `facility_use` | f64 on facilities | Share of its storage in use now. |
| `recovered_t` | f64 on global | Tonnes recovered into the chain this step. |
| `reused_t` | f64 on global | Tonnes installed in the area's projects this step. |
| `sold_t` | f64 on global | Tonnes sold for reuse beyond the area this step. |
| `reused_anywhere_t` | f64 on global | Tonnes reused this step: installed in the area's projects or sold for reuse beyond it. |
| `downcycled_t` | f64 on global | Tonnes lost and downcycled this step. |
| `landfilled_t` | f64 on global | Tonnes lost and landfilled this step. |
| `chain_held_t` | f64 on global | Tonnes in the chain now. |
| `lots_now` | f64 on global | Lots in the chain now. |
| `reused_value` | f64 on global | What the material installed this step is worth at reclaimed prices, $. |
| `demand_t` | f64 on global | Tonnes of reclaimed material the area's projects would take now (willing, within reach, needed). |
| `requirement_unmet_t` | f64 on global | Tonnes a reused-content requirement asked for that projects couldn't get, of those that ended this step. |
| `bottleneck` | f64 on global | The congested stage under most pressure this step. A stage is congested when it loses material for want of capacity (no room, not collected, kept too long) or its servers (collectors, processors, graders, reviewers) are busy (`busy` of the step) with a queue; its pressure is the tonnes queued for them over the step plus the tonnes lost. 0 collection, 1 storage and processing, 2 testing, 3 matching, 4 acceptance, 5 installation; -1: none congested (what's recovered or what's wanted limits reuse). Which stage's capacity would raise reuse most is for an experiment to say. |
| `collection_held_t` | f64 on global | Tonnes at the collection stage now (waiting or in service). |
| `collection_queue` | f64 on global | Mean lots (consignments, for collection) waiting for collection over the step. |
| `collection_use` | f64 on global | Share of collection's capacity in use over the step (matching: share of what was listed that was matched). |
| `collection_wait` | f64 on global | Mean months lots arriving at collection this step waited before service (matching: months listed lots have waited). |
| `collection_lost_t` | f64 on global | Tonnes lost at collection this step. |
| `storage_held_t` | f64 on global | Tonnes at the storage stage now (waiting or in service). |
| `storage_queue` | f64 on global | Mean lots (consignments, for collection) waiting for storage over the step. |
| `storage_use` | f64 on global | Share of storage's capacity in use over the step (matching: share of what was listed that was matched). |
| `storage_wait` | f64 on global | Mean months lots arriving at storage this step waited before service (matching: months listed lots have waited). |
| `storage_lost_t` | f64 on global | Tonnes lost at storage this step. |
| `testing_held_t` | f64 on global | Tonnes at the testing stage now (waiting or in service). |
| `testing_queue` | f64 on global | Mean lots (consignments, for collection) waiting for testing over the step. |
| `testing_use` | f64 on global | Share of testing's capacity in use over the step (matching: share of what was listed that was matched). |
| `testing_wait` | f64 on global | Mean months lots arriving at testing this step waited before service (matching: months listed lots have waited). |
| `testing_lost_t` | f64 on global | Tonnes lost at testing this step. |
| `matching_held_t` | f64 on global | Tonnes at the matching stage now (waiting or in service). |
| `matching_queue` | f64 on global | Lots listed at the end of the step. |
| `matching_use` | f64 on global | Share of matching's capacity in use over the step (matching: share of what was listed that was matched). |
| `matching_wait` | f64 on global | Mean months lots arriving at matching this step waited before service (matching: months listed lots have waited). |
| `matching_lost_t` | f64 on global | Tonnes lost at matching this step. |
| `acceptance_held_t` | f64 on global | Tonnes at the acceptance stage now (waiting or in service). |
| `acceptance_queue` | f64 on global | Mean lots (consignments, for collection) waiting for acceptance over the step. |
| `acceptance_use` | f64 on global | Share of acceptance's capacity in use over the step (matching: share of what was listed that was matched). |
| `acceptance_wait` | f64 on global | Mean months lots arriving at acceptance this step waited before service (matching: months listed lots have waited). |
| `acceptance_lost_t` | f64 on global | Tonnes lost at acceptance this step. |
| `installation_held_t` | f64 on global | Tonnes at the installation stage now (waiting or in service). |
| `installation_queue` | f64 on global | Mean lots (consignments, for collection) waiting for installation over the step. |
| `installation_use` | f64 on global | Share of installation's capacity in use over the step (matching: share of what was listed that was matched). |
| `installation_wait` | f64 on global | Mean months lots arriving at installation this step waited before service (matching: months listed lots have waited). |
| `installation_lost_t` | f64 on global | Tonnes lost at installation this step. |
| `lost_no_room_t` | f64 on global | Tonnes lost this step: no room. |
| `lost_not_collected_t` | f64 on global | Tonnes lost this step: not collected. |
| `lost_too_short_t` | f64 on global | Tonnes lost this step: too short. |
| `lost_offcuts_t` | f64 on global | Tonnes lost this step: offcuts. |
| `lost_failed_t` | f64 on global | Tonnes lost this step: failed. |
| `lost_kept_too_long_t` | f64 on global | Tonnes lost this step: kept too long. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `accept_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Median working days for designers, engineers and certifiers to accept a lot. (days) |
| `accept_graded` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | Chance a graded lot (or one of a kind that needn't be) is accepted. |
| `accept_ungraded` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Chance an ungraded lot of a structural kind is accepted for structural use (rule `none`). |
| `acceptors` | 0 | Lots under review at once (0: no limit). |
| `busy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Use of its capacity over a step at which a stage with a queue counts as congested, for `bottleneck`. |
| `certification` | `graded` | graded: structural kinds are graded before structural reuse; none: nothing is graded, and structural kinds are accepted less often; engineer: graded, and every lot also needs an engineer's sign-off (longer acceptance). One of `graded`, `none`, `engineer`. |
| `collect_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Median working days to arrange and make a collection, plus the drive. (days) |
| `collectors` | 2 | Lots collected at once (crews with trucks; 0: no limit). |
| `deliver_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Median working days to deliver an accepted lot to site. (days) |
| `engineer_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Working days more under the `engineer` rule. (days) |
| `hours_a_day` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 7.6 | Working hours a day. (h) |
| `kinds` |  |  |
| `market` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | How fast what's listed sells for reuse to buyers beyond the area, against each kind's `sells_months` (0: never). (×) |
| `max_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | Farthest a project takes reclaimed material from. (km) |
| `max_lots` | 20000 | Most lots the chain may hold at once (the layer's row limit). |
| `processors` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | A facility's processors when `processors` isn't connected. |
| `reach` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of willing projects that find what's listed, when `reach` isn't connected. |
| `reused_content` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Required reclaimed share of new buildings' material of these kinds when `reused_content` isn't connected. |
| `site_wait` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Longest a lot waits on site to be collected before it's thrown out (0: no limit). (months) |
| `speed` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 30 | Trucks' speed between sites and facilities. (km/h) |
| `spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Spread of every duration around its median (log-normal σ). |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); for facilities' opening years. Empty: the run's. |
| `storage` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | A facility's storage when `storage` isn't connected. (t) |
| `storage_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Every facility's storage times this (a lever for experiments). (×) |
| `test_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Median working days to set up grading a lot (plus `test_days_per_t`). (days) |
| `test_days_per_t` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Median working days of grading a tonne (visual grading to FWPA G01, about a minute a piece). (days) |
| `testers` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Lots graded at once when `testers` isn't connected (0: no limit). |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `window` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Projects take reclaimed material from approval until this share of their works is done. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
