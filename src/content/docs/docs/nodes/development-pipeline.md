---
title: "Development pipeline"
description: "New dwellings by zone and type (low, medium and high density) through planning applications and decisions, appeals, permits that proceed or lapse, presales and finance, building approval…"
editUrl: false
---

`development/pipeline`

New dwellings by zone and type (low, medium and high density) through planning applications and decisions, appeals, permits that proceed or lapse, presales and finance, building approval, commencement and construction, in quarters. Feasibility comes from residual land values, build times and builders' failures from Construction capacity; decision times, fast pathways and presale rules are levers.

## How it works

By zone and type (detached houses, medium density, apartments), quarterly: applications from the feasible room left (and expected growth), decisions over Erlang-distributed days with the fast pathways by date, refusals and appeals to the tribunal, permits waiting to proceed (longer when feasibility falls: `warehousing`), expiring and extended by date, presales before finance (by the presale requirement by date, with build-to-rent exempt), building approval (what the ABS counts), commencement, construction stretched by Construction capacity, stalls when builders fail, completions and the dwellings they replace. Zone outputs by type; regional totals; mean decision days, months from approval to completion and from application to completion (for Residual land values' holding costs); and the last four quarters' approvals and completions (`approvals_year`, `other_approvals_year`, `completions_year`), to compare with yearly data. Each stage is an exponential wait solved exactly over the quarter for what was there and what entered, so its mean time is its parameter and work can pass several stages in a quarter; dated rules apply from the quarter they start in.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs), grid cells or parcels). |
| `global` | global layer | Run-wide values. |
| `room_house` | f64 on zones | Net low-density dwellings the zone could still add (planned greenfield lots, vacant and subdivided lots), at the start; any rise later adds room. Unconnected: the initial dwellings × `room_factor`. |
| `room_medium` | f64 on zones | The same for medium density (zoned capacity). |
| `room_apartment` | f64 on zones | The same for high density. |
| `feasible` | \[f64; 3\] on zones | Share of each type's room that is feasible to develop now (from Residual land values). Unconnected: all of it. |
| `rebuild_feasible` | f64 on zones | Share of detached houses where a knock-down rebuild pays (from Residual land values). Unconnected: houses' feasible share. |
| `initial_dwellings` | f64 on zones | Dwellings at the start. |
| `detached` | f64 on zones | Detached houses (Census separate houses), for knock-down rebuilds. Unconnected: none. |
| `decision_scale` | f64 on zones | Each zone's decision times relative to the region's (councils differ; e.g. a council's median days ÷ the region's). |
| `decision_factor` | f64 on global | Factor on decision times (a lever; connect a policy control). |
| `presale_demand` | f64 on global | Demand for off-the-plan dwellings, an index (from Investors' returns' new-build demand, or Credit's borrowing index; delayed). |
| `expected_growth` | f64 on global | Expected real price growth a year (e.g. the regional market's recent growth), for `expect_weight`. |
| `stretch` | f64 on global | Build times' factor (from Construction capacity; delayed). |
| `failure_rate` | f64 on global | Share of dwellings under construction whose builder fails, a year (from Construction capacity; delayed). |

## Outputs

| Port | Carries | |
|---|---|---|
| `applications` | \[f64; 3\] on zones | Dwellings applied for this step, by type. |
| `approvals` | \[f64; 3\] on zones | Dwellings approved for construction this step (building approvals as the ABS counts them, building permits in the US), by type. |
| `commencements` | \[f64; 3\] on zones | Dwellings commenced this step, by type. |
| `completions` | \[f64; 3\] on zones | Dwellings completed this step (gross), by type. |
| `under_construction` | \[f64; 3\] on zones | Dwellings under construction now (stalled included), by type. |
| `permits` | \[f64; 3\] on zones | Dwellings with planning permits or ready to build, not yet approved for construction (those in presales included), by type. |
| `pipeline` | \[f64; 3\] on zones | Dwellings applied for and not yet completed, by type. |
| `net_added` | f64 on zones | Dwellings added this step, net of those demolished for them. |
| `dwellings` | f64 on zones | Dwellings now. |
| `total_applications` | \[f64; 3\] on global | Dwellings applied for this step, by type. |
| `total_decided` | \[f64; 3\] on global | Dwellings in applications decided this step, by type. |
| `total_refused` | \[f64; 3\] on global | Dwellings refused this step, by type. |
| `total_appealed` | \[f64; 3\] on global | Dwellings in decisions appealed this step, by type. |
| `total_lapsed` | \[f64; 3\] on global | Dwellings whose permits lapsed this step, by type. |
| `total_approvals` | \[f64; 3\] on global | Dwellings approved for construction this step, by type. |
| `total_commencements` | \[f64; 3\] on global | Dwellings commenced this step, by type (for Construction capacity's `commenced`). |
| `total_completions` | \[f64; 3\] on global | Dwellings completed this step, by type. |
| `total_under_construction` | \[f64; 3\] on global | Dwellings under construction now, by type (for Construction capacity). |
| `total_permits` | \[f64; 3\] on global | Unused permits now, by type. |
| `decision_days` | \[f64; 3\] on global | Mean days to a planning decision for applications now, by type (the median is 0.84 of it). |
| `approval_to_completion` | \[f64; 3\] on global | Mean months from building approval to completion now, by type. |
| `duration` | \[f64; 3\] on global | Mean months from application to completion now, by type (for Residual land values' holding costs). |
| `approvals_year` | \[f64; 3\] on global | Dwellings approved for construction in the last four quarters, by type (for comparison with yearly data). |
| `other_approvals_year` | f64 on global | Medium and high density dwellings approved in the last four quarters. |
| `completions_year` | f64 on global | Dwellings completed in the last four quarters, all types. |
| `completions_total` | f64 on global | Dwellings completed this step, all types (gross: for Housing market's `completions`). |
| `net_added_total` | f64 on global | Dwellings added this step, net. |
| `total_dwellings` | f64 on global | Dwellings in the region. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `abandon_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.2 | Share of stalled work abandoned (judgement). |
| `applicant_appeal_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | High density: Share of refusals appealed by applicants (judgement). |
| `applicant_appeal_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Low density: Share of refusals appealed by applicants (judgement). |
| `applicant_appeal_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Medium density: Share of refusals appealed by applicants (judgement). |
| `apply_rate_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | High density: Share of the feasible room left applied for a year (judgement until calibrated). (1/yr) |
| `apply_rate_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | Low density: Share of the feasible room left applied for a year (judgement until calibrated). (1/yr) |
| `apply_rate_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.02 | Medium density: Share of the feasible room left applied for a year (judgement until calibrated). (1/yr) |
| `approve_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | High density: Share of decisions that approve (judgement). |
| `approve_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.95 | Low density: Share of decisions that approve (judgement). |
| `approve_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Medium density: Share of decisions that approve (judgement). |
| `btr_share` | see the app | Share of each type's dwellings built to rent (no presales), by date: 'DATE: house medium apartment'. |
| `build_months_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 18 | High density: Mean months from commencement to completion at the normal pace (as Construction capacity's). (months) |
| `build_months_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6.4 | Low density: Mean months from commencement to completion at the normal pace (as Construction capacity's). (months) |
| `build_months_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9.3 | Medium density: Mean months from commencement to completion at the normal pace (as Construction capacity's). (months) |
| `commence_months_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4.8 | High density: Mean months from building approval to commencement (Australia, 2018–19: 0.70, 0.91 and 1.59 quarters for houses, townhouses and apartments; ABS Building Activity). (months) |
| `commence_months_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2.1 | Low density: Mean months from building approval to commencement (Australia, 2018–19: 0.70, 0.91 and 1.59 quarters for houses, townhouses and apartments; ABS Building Activity). (months) |
| `commence_months_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2.7 | Medium density: Mean months from building approval to commencement (Australia, 2018–19: 0.70, 0.91 and 1.59 quarters for houses, townhouses and apartments; ABS Building Activity). (months) |
| `decision_days_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 240 | High density: Mean calendar days to the responsible authority's decision, standard pathway (judgement until calibrated to the Planning Permit Activity Reporting System; Victoria's average across applications: 145 days, 2025). (days) |
| `decision_days_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 90 | Low density: Mean calendar days to the responsible authority's decision, standard pathway (judgement until calibrated to the Planning Permit Activity Reporting System; Victoria's average across applications: 145 days, 2025). (days) |
| `decision_days_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 180 | Medium density: Mean calendar days to the responsible authority's decision, standard pathway (judgement until calibrated to the Planning Permit Activity Reporting System; Victoria's average across applications: 145 days, 2025). (days) |
| `expect_weight` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Response of applications to expected real price growth: × exp(weight × growth a year) (developers releasing and applying faster when prices rise). |
| `expiry` | `1988-01-01: 2 2025-11-25: 3` | Years after which an unused permit expires, by date, one period a line: 'DATE: years' (applied to permits already granted). |
| `extension_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Share of permits reaching expiry that are extended (judgement). |
| `extension_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2 | Mean years an extended permit lasts before it lapses unused (they proceed meanwhile as others do). (yr) |
| `fast_days_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 90 | High density: Mean days on a fast pathway (VicSmart, deemed to comply codes). (days) |
| `fast_days_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | Low density: Mean days on a fast pathway (VicSmart, deemed to comply codes). (days) |
| `fast_days_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 60 | Medium density: Mean days on a fast pathway (VicSmart, deemed to comply codes). (days) |
| `fast_share` | see the app | Share of each type's planning applications on a fast pathway, by date: 'DATE: house medium apartment'. |
| `go_months_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9 | High density: Mean months from a permit to building approval, at usual feasibility (judgement). (months) |
| `go_months_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | Low density: Mean months from a permit to building approval, at usual feasibility (judgement). (months) |
| `go_months_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 9 | Medium density: Mean months from a permit to building approval, at usual feasibility (judgement). (months) |
| `initial_dwellings` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Dwellings per zone when `initial_dwellings` isn't connected. |
| `objector_appeal_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | High density: Share of approvals on the standard pathway appealed by objectors (judgement). |
| `objector_appeal_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.01 | Low density: Share of approvals on the standard pathway appealed by objectors (judgement). |
| `objector_appeal_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.06 | Medium density: Share of approvals on the standard pathway appealed by objectors (judgement). |
| `permit_share_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | High density: Share needing a planning permit (houses: judgement; many single dwellings need none). |
| `permit_share_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Low density: Share needing a planning permit (houses: judgement; many single dwellings need none). |
| `permit_share_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Medium density: Share needing a planning permit (houses: judgement; many single dwellings need none). |
| `presale_months_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 12 | High density: Mean months to presell at the start's demand and requirement (judgement). (months) |
| `presale_months_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6 | Low density: Mean months to presell at the start's demand and requirement (judgement). (months) |
| `presale_months_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6 | Medium density: Mean months to presell at the start's demand and requirement (judgement). (months) |
| `presale_requirement` | `2000-01-01: 50% 2017-03-29: 60% 2025-02-12: 50%` | Presales lenders require, by date: 'DATE: share' (only its ratio to the start's matters). |
| `presale_share_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.9 | High density: Share of dwellings presold before construction finance, before build-to-rent (judgement). |
| `presale_share_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Low density: Share of dwellings presold before construction finance, before build-to-rent (judgement). |
| `presale_share_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Medium density: Share of dwellings presold before construction finance, before build-to-rent (judgement). |
| `rebuild_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.004 | Knock-down rebuilds a year as a share of detached houses, at full feasibility (judgement: about 0.4%). (1/yr) |
| `replaced_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | High density: Existing dwellings demolished per new dwelling, at most 0.95 (new houses on room: 0 regardless; rebuilt houses: 1). |
| `replaced_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Low density: Existing dwellings demolished per new dwelling, at most 0.95 (new houses on room: 0 regardless; rebuilt houses: 1). |
| `replaced_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Medium density: Existing dwellings demolished per new dwelling, at most 0.95 (new houses on room: 0 regardless; rebuilt houses: 1). |
| `restart_months` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6 | Mean months for work stalled by a builder's failure to restart (judgement). (months) |
| `room_factor` | `0.05, 0.1, 0.05` | Room of each type as a share of the initial dwellings, when `room` isn't connected (three numbers, or one for all). |
| `start` |  | The date the run starts, if not the run's (Run settings). Empty: the run's. |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `types` | `house, medium density, apartment` | Labels of the three types, low, medium and high density, separated by commas (for reports). |
| `vcat_approve_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | High density: Share of appeals ending in a permit (judgement). |
| `vcat_approve_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | Low density: Share of appeals ending in a permit (judgement). |
| `vcat_approve_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | Medium density: Share of appeals ending in a permit (judgement). |
| `vcat_months_apartment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | High density: Mean months for the tribunal to decide an appeal (VCAT: 175 days from lodgement to hearing on average, 2025). (months) |
| `vcat_months_house` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Low density: Mean months for the tribunal to decide an appeal (VCAT: 175 days from lodgement to hearing on average, 2025). (months) |
| `vcat_months_medium` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | Medium density: Mean months for the tribunal to decide an appeal (VCAT: 175 days from lodgement to hearing on average, 2025). (months) |
| `warehousing` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Elasticity of proceeding with a permit to feasibility against its usual level (0: none). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
