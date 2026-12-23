---
title: "Construction projects"
description: "Building projects as staged work: approval by assessors, demolition by crews, construction or a refit by builders, each taking a drawn time and waiting when all are busy."
editUrl: false
---

`construction/projects`

Building projects as staged work: approval by assessors, demolition by crews, construction or a refit by builders, each taking a drawn time and waiting when all are busy. Every tonne is in the ledger: demolition moves a building's materials to its project's waste and removes the building; construction is supplied month by month from suppliers outside the area; completion puts the new building up with what was delivered; waste goes each month to recyclers or landfill by `recovery`. Makes the projects as a layer, and the representative day's construction trucks as trips for mesoscopic traffic.

## How it works

Building projects as rows of its own layer (`projects`), through process stages: approval (`assessors`, 0 unlimited; `approval_months` 2.5 + 1 a floor, refits 1.5), demolition (`demolition_crews`; `demolition_days` 10 + 10 per 1,000 m²) and construction or works (`builders`; `build_months` 7 + 1.5 a floor, refits 3), each time drawn around its mean (`spread` 0.4), waiting when everyone is busy. Projects start from the development model's starts (replacing what's on the parcel), the lifecycle's replacements (the same floor space and use) and its refits. Every tonne is in the ledger: demolition moves a building's `materials` (its stock, from `stock_start`, e.g. [`generate/materials`](../../nodes/generate-materials/)' `stock_t`) into the project's `waste` and removes the building; deliveries come monthly from `supply` (a source account outside the area) by RASMI's median intensities for the new building's type and structure (× `intensity_scale`), with offcuts (`waste_share` by material) to the waste; completion adds the building (a row, with its use, floors, structure, dwellings and the year) and moves what was delivered into it; a refit swaps `refit_share` of each material for new. Waste leaves each month to `recycled` (a boundary account) or `landfilled` (a sink) by the recovery shares. Each representative day's trucks are rows of `trucks` (lines from `supplier_at`, to `recycler_at` and `landfill_at`; `payload` 15 t, `load_factor` 0.5), for traffic. Outputs the buildings as they stand (`floor_area_now`, `use_now`, `built_now`, `dwellings_now`, `business_floor_area`, `busy`...), what's on each parcel, each project's stage, and counts: projects started and under way, new buildings, refits, sites cleared (as permits count them), buildings demolished, floor space and dwellings completed, tonnes demolished, delivered, recycled and landfilled, trucks, and approval waits.

Agents follow the buildings ([`agents/population`](../../nodes/agents-population/), [`agents/firms`](../../nodes/agents-firms/)): new buildings add dwellings and floor space, and those living or working in a demolished building move, or leave or close if there's no room.

## Inputs

| Port | Carries | |
|---|---|---|
| `buildings` | building layer | The buildings (their rows change: demolished and built). |
| `parcels` | parcel layer | Parcels development builds on. |
| `global` | global layer | Run-wide values. |
| `floor_area` | f64 on buildings | Each building's floor area at the start, m². |
| `floors` | f64 on buildings | Its floors above ground. |
| `use` | category on buildings | Its use (as `functions` names them; unconnected: one unnamed use, counted as non-residential). |
| `built` | f64 on buildings | The year it was built. |
| `structure` | category on buildings | Its structure (C, M, S, T, or words such as concrete or timber; from 'Material stocks'). |
| `dwellings` | f64 on buildings | Its dwellings (missing: residential floor area ÷ `dwelling_size`). |
| `stock_start` | \[f64; 8\] on buildings | Tonnes of each material it holds at the start (from 'Material stocks'). |
| `refit` | f64 on buildings | 1 where the owner wants a refit (from the building lifecycle). |
| `replace` | f64 on buildings | 1 where the owner wants it replaced like for like (from the building lifecycle). |
| `deconstruct` | f64 on buildings | Chance its contractor deconstructs it rather than demolishing it, or strips out a refit for reuse (from 'Deconstruction or demolition'; unconnected: never). |
| `deconstruct_required` | f64 on buildings | 1 where deconstruction is required: the project waits for a crew however long it takes. |
| `salvage` | \[f64; 8\] on buildings | Share of each material deconstruction recovers for reuse (the rest is waste). |
| `strip_salvage` | \[f64; 8\] on buildings | Share of each material a refit's strip-out recovers of what it replaces. |
| `demolish_salvage` | \[f64; 8\] on buildings | Share of each material mechanical demolition recovers for reuse. |
| `start` | f64 on parcels | Floor area of a new building development starts on the parcel, m² (0: none). |
| `start_use` | category on parcels | Its use. |
| `start_floors` | f64 on parcels | Its floors. |
| `start_dwellings` | f64 on parcels | Its dwellings (missing: from `dwelling_size`). |
| `recovery` | \[f64; 8\] on global | Share of each material's waste recycled (from 'Waste recovery'; unconnected: `recovery` for all). |
| `roads` | layer | Streets (lines), so a new building faces its street. |
| `env_floors` | f64 on parcels | Floors the envelope allows (from 'Building envelopes'), for the buildings generator. |
| `env_coverage` | f64 on parcels | Share of the parcel a building may cover. |
| `env_floor_area` | f64 on parcels | Floor area allowed, m². |
| `env_use` | category on parcels | What may be built (residential, mixed, commercial, industrial or none). |
| `env_front` | f64 on parcels | Setback from the street, m. |
| `env_side` | f64 on parcels | Setback from the sides, m. |
| `env_rear` | f64 on parcels | Setback from the rear, m. |
| `building_generator` | generator | Places and masses new buildings within their parcel's envelope. Unwired: the parcel scaled to the floor area over its floors. |

## Outputs

| Port | Carries | |
|---|---|---|
| `floor_area_now` | f64 on buildings | Floor area, m². |
| `floors_now` | f64 on buildings | Floors. |
| `use_now` | category on buildings | Use. |
| `built_now` | f64 on buildings | Year built. |
| `refitted` | f64 on buildings | Year of its last refit (missing: none in the run). |
| `structure_now` | category on buildings | Structure (C, M, S, T). |
| `dwellings_now` | f64 on buildings | Dwellings. |
| `parcel` | f64 on buildings | The parcel it stands on (row of the parcels; missing: none). |
| `is_dwelling` | u8 on buildings | 1 for a building of dwellings (RASMI's RS or RM by `functions`). |
| `business_floor_area` | f64 on buildings | Floor area for business (all of a building that isn't of dwellings), m². |
| `busy` | u8 on buildings | 1 while a project is under way on it. |
| `typology_now` | category on buildings | Its type (the typology library's: told from floors, use and dwellings, or the buildings generator's for new buildings). |
| `materials` | \[f64; 8\] on buildings | Tonnes of each material in each building. |
| `parcel_busy` | u8 on parcels | 1 while a project is under way on the parcel. |
| `parcel_floor_area` | f64 on parcels | Floor area of the buildings on the parcel, m². |
| `projects` | project layer | Projects under way, at their sites. |
| `kind` | u8 on projects | 0 a new building, 1 a refit. |
| `stage` | u8 on projects | 0 approval, 1 demolition, 2 construction or works, 3 done, 4 deconstruction. |
| `started` | f64 on projects | Year it started (applied). |
| `project_floor_area` | f64 on projects | Floor area it builds or refits, m². |
| `delivered` | \[f64; 8\] on projects | Tonnes delivered to site and not yet built in (reclaimed material delivered by others counts as supplied). |
| `waste` | \[f64; 8\] on projects | Tonnes of waste on site. |
| `salvaged` | \[f64; 8\] on projects | Tonnes recovered for reuse by deconstruction or a refit's strip-out, until collected ('Reuse chain'); what's left when the project ends goes as waste. |
| `method` | u8 on projects | 1 where the site is deconstructed (or a refit stripped out for reuse), else 0. |
| `needs_left` | \[f64; 8\] on projects | Tonnes of each material still to be delivered for its works, offcuts included. |
| `progress` | f64 on projects | Share of the works done (0 until they begin). |
| `project_type` | u8 on projects | RASMI use type of what it builds or refits: 0 single-family (RS), 1 multifamily (RM), 2 non-residential (NR). |
| `project_structure` | u8 on projects | Structure of what it builds or refits: 0 concrete, 1 masonry, 2 steel, 3 timber. |
| `cleared_type` | u8 on projects | RASMI use type of the (largest) building it clears or refits (255: none). |
| `cleared_structure` | u8 on projects | Its structure (255: none). |
| `cleared_built` | f64 on projects | The year it was built (missing: unknown or none). |
| `trucks` | trip layer | The representative day's construction trucks: lines from where each leaves to where it goes. |
| `departure` | f64 on trucks | When it leaves, seconds after midnight. |
| `truck_kind` | u8 on trucks | 0 a delivery, 1 waste to a recycler, 2 waste to landfill. |
| `load` | f64 on trucks | Tonnes carried. |
| `supply` | \[f64; 8\] on global | Suppliers outside the area: minus what they have supplied. |
| `recycled` | \[f64; 8\] on global | Recyclers outside the area: what they have received. |
| `landfilled` | \[f64; 8\] on global | Landfill: what it has received. |
| `active` | f64 on global | Projects under way. |
| `in_approval` | f64 on global | Projects waiting for or in approval. |
| `demolishing` | f64 on global | Projects waiting for or in demolition. |
| `building` | f64 on global | Projects waiting for or in construction or works. |
| `started_count` | f64 on global | Projects started this step. |
| `completed` | f64 on global | Projects completed this step. |
| `demolished` | f64 on global | Buildings demolished this step. |
| `floor_area_completed` | f64 on global | Floor area of new buildings completed this step, m². |
| `dwellings_completed` | f64 on global | Dwellings in new buildings completed this step. |
| `demolished_t` | f64 on global | Tonnes of materials in buildings demolished this step. |
| `delivered_t` | f64 on global | Tonnes delivered to sites this step. |
| `recycled_t` | f64 on global | Tonnes of waste sent to recyclers this step. |
| `landfilled_t` | f64 on global | Tonnes of waste sent to landfill this step. |
| `trucks_today` | f64 on global | Construction trucks on the representative day. |
| `approval_wait` | f64 on global | Mean months projects waited for an assessor so far. |
| `builders_busy` | f64 on global | Share of builders' capacity in use this step (0 when unlimited). |
| `new_buildings` | f64 on global | New buildings completed this step (as building permits for new buildings count them). |
| `refits_completed` | f64 on global | Refits completed this step. |
| `demolitions` | f64 on global | Sites cleared this step: projects whose demolition finished, however many buildings were on the site (as demolition permits count them). |
| `deconstructions` | f64 on global | Sites deconstructed this step (those that fell back to demolition don't count). |
| `deconstructing` | f64 on global | Projects waiting for or in deconstruction. |
| `deconstruction_fallbacks` | f64 on global | Projects demolished this step after waiting too long for a deconstruction crew. |
| `strip_outs` | f64 on global | Refits stripped out for reuse this step. |
| `salvaged_t` | f64 on global | Tonnes recovered for reuse this step. |
| `reclaimed_in_t` | f64 on global | Tonnes of reclaimed material delivered to sites by others this step (counted as supplied). |
| `unclaimed_t` | f64 on global | Tonnes recovered for reuse but not collected by the time the project ended, sent as waste this step. |
| `forgone_t` | f64 on global | Tonnes deconstruction would have recovered beyond demolition's from sites demolished this step (the loss at recovery). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `approval_months` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2.5 | Median time from applying to starting a new building (planning and building permits), plus `approval_months_per_floor` a floor: Victoria's approval-to-completion times less ABS completion times give about 4 months for houses and 10 for apartments (Master Builders 2023–24). (months) |
| `approval_months_per_floor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Median months more a floor. (months) |
| `assessors` | 0 | Applications assessed at once (0: no limit). |
| `build_months` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 7 | Median months to build a new building, plus `build_months_per_floor` a floor (fitted to the ABS's average completion times: houses 9.2 months and townhouses 11.7 in 2024–25, Victoria's apartments about 20). (months) |
| `build_months_per_floor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Median months more a floor. (months) |
| `builders` | 0 | Constructions and refits at once (0: no limit). |
| `deconstruction_crews` | 0 | Deconstructions at once (0: no limit). |
| `deconstruction_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.6 | Deconstruction takes this many times as long as demolishing the same buildings (full deconstruction 55–60% longer in NSW case studies). (×) |
| `deconstruction_wait` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Longest a project waits for a deconstruction crew before the site is demolished instead (0: no limit), unless deconstruction is required. (months) |
| `demolition_crews` | 0 | Demolitions at once (0: no limit). |
| `demolition_days` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Working days to demolish a building, plus `demolition_days_per_1000` per 1,000 m². (days) |
| `demolition_days_per_1000` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Working days per 1,000 m² demolished. (days) |
| `dwelling_size` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 85 | Floor area per apartment where dwellings aren't given (a house is one dwelling). (m²) |
| `functions` | see the app | Which uses are RASMI's single-family (RS), multifamily (RM) or non-residential (NR) types, as for 'Material stocks'; other uses are NR. |
| `intensity_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | New buildings' materials: RASMI's median intensities for Australia and New Zealand times this. |
| `landfill_at` |  | Where waste is landfilled, as 'x, y' (empty: the south-west corner of the buildings). |
| `load_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | How full trucks are on average: deliveries come in part loads (about 0.2 trucks per m² of new floor area, Danish EPA 2002). |
| `payload` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Tonnes a full truck carries (rigid tippers about 12 t, trucks and dogs about 28 t). (t) |
| `recovery` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Share of waste recycled when `recovery` isn't connected. |
| `recycler_at` |  | Where waste is recycled, as 'x, y' (empty: the middle of the buildings' west edge). |
| `refit_approval_months` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Median time to approve a refit. (months) |
| `refit_months` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Median months of a refit's works. (months) |
| `refit_share` | `{"aluminum":0.3,"brick":0.02,"concrete":0.02,"copper":0.5,"glass":0.3,"plastics":0.5,"steel":0.05,"wood":0.25}` | Share of each material a refit replaces. |
| `spread` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Spread of every duration around its median (log-normal σ). |
| `start` |  | The date the run starts (time 0): a date or a decimal year (2021 is 1 January 2021), if not the run's (Run settings); buildings built and refitted during the run get calendar years, as the lifecycle reads them. Empty: the run's. |
| `structures` | see the app | Structures of new buildings, as 'Material stocks' rules: a use type, conditions on floors, '=', each structure's share. |
| `supplier_at` |  | Where deliveries come from, as 'x, y' in the buildings' coordinates (empty: the north-west corner of the buildings). |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `typologies` | `melbourne` | Building types, telling buildings' types apart when `building_generator` isn't connected (a connected one brings its own): a library shipped with the app (melbourne: Greater Melbourne's seven common types, typologies/melbourne.ron), or `file` for `typologies_file`. One of `melbourne`, `file`. |
| `typologies_file` |  | A typology library file (relative to the graph), when `typologies` is `file`. |
| `waste_share` | `{"aluminum":0.03,"brick":0.05,"concrete":0.04,"copper":0.03,"glass":0.03,"plastics":0.15,"steel":0.03,"wood":0.1}` | Construction waste as a share of each material delivered. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
