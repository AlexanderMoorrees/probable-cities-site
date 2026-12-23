---
title: "Schools"
description: "Students by zone and level placed at schools, with their places by level."
editUrl: false
---

`education/schools`

Students by zone and level placed at schools, with their places by level. Government students go to their designated school (the nearest government school offering the level, the rule metropolitan school zones are drawn by, or a school named by zone), to the nearest school with room, or by choice (Huff's shares, places limiting); non-government students choose among non-government schools, those none takes going to their government school. A designated school takes every student in its zone, so those beyond its permanent places need temporary classrooms (up to a share of its places) and the rest are unhoused; under the other rules, full schools turn students away. Writes each school's students, places, students beyond places, temporary classrooms and the shortfall near each site for the levels it offers (for facility planning, which opens candidate schools), each zone's shortfall and distance to school, and the totals. Distances are straight lines; schools are in service by their dates or a planner's flag.

## How it works

Students by zone and level (`students`, `government`) placed at schools with permanent places by level (`capacity`; `places` where missing) each year. Non-government students choose among non-government schools (Huff's shares, e^(−`private_decay` × km), places limiting), the rest going to their government school. Government students by `allocation`: `catchment` (default), to their designated school (`designated`, by `school_id`; else the nearest government school offering the level), which takes them all; `nearest`, to the nearest with room, nearer students first; `choice`, Huff's shares (`decay`) with places limiting. Beyond a designated school's places, temporary classrooms (up to `temporary_share` of its places, in classes of `class_sizes`) and then unhoused students. Writes each school's students by level, students beyond places, temporary classrooms, utilisation and the shortfall within `radius` of each site for the levels it offers (`unmet_nearby`, for [`planning/facilities`](../../nodes/planning-facilities/) with `unmet_from` = `nearby`, which takes the best candidate that is short and counts committed places only against candidates within `nearby_radius` of the same `group`, a school's type); each zone's students unplaced, its shortfall (unplaced, and its share of its school's students beyond places) and distance to school; and the totals by level. Straight-line distances; schools in service by their dates (`opened`, `closed`) or a planner's `in_service`.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones where students live (census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells). |
| `schools` | facility layer | Schools (points): open, dated and candidate sites. |
| `global` | global layer | Run-wide values. |
| `students` | \[f64; 2\] on zones | Students by level (from enrolment). |
| `government` | \[f64; 2\] on zones | Students by level at government schools (from enrolment). Missing: all of them. |
| `designated` | \[f64; 2\] on zones | Each zone's designated school by level, by its `school_id` (from a school zone layer). Missing, or a school not in service: the nearest government school offering the level. |
| `capacity` | \[f64; 2\] on schools | Each school's permanent places by level (0: doesn't offer it). Missing: `places`. |
| `public` | f64 on schools | 1 for a government school, 0 for a non-government one (missing: government). |
| `school_id` | f64 on schools | Each school's number, for `designated`. |
| `attraction` | \[f64; 2\] on schools | Each school's pull in choice by level beyond its places (its standing, a calibration's factor), multiplying them in Huff's shares. Missing: 1. |
| `type` | category on schools | Each facility's type, for `facility_type`. |
| `opened` | f64 on schools | Year each school opened (decimal; missing: open from the start; 9999 or more: a candidate site, not in service). |
| `closed` | f64 on schools | Year each school closed (decimal; missing: never). |
| `in_service` | u8 on schools | 1 where a school is in service (from facility planning; delayed). Connected: dates aren't read. |

## Outputs

| Port | Carries | |
|---|---|---|
| `enrolled` | \[f64; 2\] on schools | Students by level. |
| `use` | f64 on schools | Students, all levels (for facility planning). |
| `places` | f64 on schools | Permanent places, all levels, in service or not (for facility planning). |
| `utilisation` | f64 on schools | Students ÷ permanent places (missing: not in service). |
| `over` | \[f64; 2\] on schools | Students by level beyond the permanent places. |
| `temporary` | f64 on schools | Temporary classrooms needed (students beyond places, up to `temporary_share` of them, ÷ `class_sizes`, rounded up by level). |
| `unhoused` | f64 on schools | Students beyond permanent and temporary places. |
| `unmet_nearby` | f64 on schools | Shortfall within `radius` of each site, in service or not, for the levels it offers: where a new school would serve most. |
| `open_now` | f64 on schools | 1 where the school is in service now. |
| `unplaced` | f64 on zones | Students no school takes (none within reach with room, or none offering their level). |
| `shortfall` | f64 on zones | Students without a permanent place: those unplaced and their share of their schools' students beyond places. |
| `distance` | f64 on zones | Mean distance to school of the students placed, km. |
| `students_total` | \[f64; 2\] on global | Students by level. |
| `places_total` | \[f64; 2\] on global | Permanent places in service by level. |
| `shortfall_total` | \[f64; 2\] on global | Students without a permanent place, by level. |
| `temporary_total` | f64 on global | Temporary classrooms needed. |
| `unhoused_total` | f64 on global | Students beyond permanent and temporary places. |
| `unplaced_total` | f64 on global | Students no school takes. |
| `mean_distance` | f64 on global | Mean distance to school, km. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `allocation` | `catchment` | How government students are placed: at their designated school, which takes them all; at the nearest government school with room (nearer students first); or by choice, Huff's shares with places limiting. One of `catchment`, `nearest`, `choice`. |
| `class_sizes` | `primary = 21, secondary = 23` | Students per class by level, for temporary classrooms: one for all, one per level, or `level = value` (levels not named: 22). |
| `decay` | `primary = 0.5, secondary = 0.25` | How fast choice falls with distance by level, 1/km: Huff's shares fall by e^(−decay × km). One number for all, one per level, or `level = value` (levels not named: 0.4, or a lone number given). |
| `facility_type` |  | Only facilities of this type (by `type`; case ignored). Empty: every facility. |
| `levels` | `primary, secondary` | The levels, in enrolment's order (names; `name = ages` as enrolment's is read too). Sets the width of the fields by level. |
| `places` | `0` | Places by level for schools whose `capacity` is missing: one for all, one per level, or `level = value` (0: not offered). |
| `private_decay` | `primary = 0.3, secondary = 0.15` | The same for non-government students choosing non-government schools (levels not named). |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10 | Farthest a student travels to a school by choice or to the nearest with room, and how far a site's shortfall nearby reaches. (km) |
| `start` |  | The date the run starts, for schools' dates, if not the run's (a date or a decimal year). Empty: the run's. |
| `temporary_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | Most temporary places a school can add, as a share of its permanent places. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
