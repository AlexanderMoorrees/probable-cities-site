---
title: "Firms (agents)"
description: "Establishments as agents: jobs grow or shrink in proportion to size (Gibrat's law, small ones more variable), small establishments close more often, new small ones open, and some move."
editUrl: false
---

`agents/firms`

Establishments as agents: jobs grow or shrink in proportion to size (Gibrat's law, small ones more variable), small establishments close more often, new small ones open, and some move. The floor space each needs is matched to buildings with space free, nearer and roomier first. A month a step by default; the firms layer follows, a move replacing the row at the new place.

## How it works

Establishments month by month: jobs by Gibrat's law (`volatility` 0.25 for one job, falling as jobs^-0.2), scaled so jobs grow at `growth` a year (or connected); closures at `closure_rate` (8% a year), more of the small (jobs^-0.3); openings of 1–4 jobs at `opening_rate` (9%), copying an industry; and moves, by those needing `crowding` (1.25) times the space they have and by `move_rate` (5% a year) of the rest. Floor space (`space_per_job`, 25 m²) is matched whole to buildings with space free (`floor_space`, or what they use at the start with `vacancy` more), nearer and roomier first; an opening with nowhere to go doesn't open. Outputs `jobs_now`, `industry_now`, `space`, `building_now` and `opened` on the firms, space used and free on buildings, and counts of establishments, jobs, openings, closures and moves.

## Inputs

| Port | Carries | |
|---|---|---|
| `firms` | firm layer | Establishments (from 'Synthetic firms'). |
| `buildings` | building layer | Buildings they occupy. |
| `global` | global layer | Run-wide values. |
| `jobs` | f64 on firms | Each establishment's jobs at the start. |
| `industry` | category on firms | Its industry (kept, and copied by new establishments like it). |
| `building` | f64 on firms | Its building at the start (row of the buildings; missing: the nearest). |
| `floor_space` | f64 on buildings | Floor space for business in each building, m² (missing or unconnected: what its establishments use at the start, with `vacancy` more). |
| `growth` | f64 on global | Growth in jobs a year (from an employment model; unconnected: `growth`). |

## Outputs

| Port | Carries | |
|---|---|---|
| `jobs_now` | f64 on firms | Jobs. |
| `industry_now` | category on firms | Industry. |
| `space` | f64 on firms | Floor space it uses, m². |
| `building_now` | f64 on firms | The building it is in (row of the buildings; missing if none). |
| `opened` | f64 on firms | Years into the run it opened (0: open at the start). |
| `space_used` | f64 on buildings | Floor space establishments use, m². |
| `space_free` | f64 on buildings | Floor space free, m². |
| `firm_count` | f64 on global | Establishments. |
| `total_jobs` | f64 on global | Jobs. |
| `openings` | f64 on global | Establishments opened this step. |
| `closures` | f64 on global | Establishments closed this step. |
| `relocations` | f64 on global | Establishments that moved this step. |
| `space_vacancy` | f64 on global | Share of floor space free. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `closure_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Share of establishments closing a year (ABS business exits: about 8% of employing businesses), more of the small: in proportion to jobs^-0.3. (1/yr) |
| `crowding` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.25 | An establishment needing this many times the space it has looks for more. |
| `growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.015 | Growth in jobs a year when `growth` isn't connected. (1/yr) |
| `move_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Share of establishments moving a year for reasons other than space. (1/yr) |
| `opening_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.09 | New establishments a year, as a share of those open. (1/yr) |
| `search_km` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5 | How far establishments look for space. (km) |
| `space_per_job` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 25 | Floor space each job needs. (m²) |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `vacancy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Share of floor space free at the start, in buildings without `floor_space`. |
| `volatility` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.25 | Spread of a one-job establishment's growth in a year (log jobs), falling as jobs^-0.2 for larger ones. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
