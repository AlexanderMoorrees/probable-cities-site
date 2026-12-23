---
title: "Employment (location choice)"
description: "Jobs by sector and zone: each sector grows at its own rate, and new and relocating jobs choose zones by access to workers, the density of jobs already there, residents nearby and the cost of space."
editUrl: false
---

`employment/location_choice`

Jobs by sector and zone: each sector grows at its own rate, and new and relocating jobs choose zones by access to workers, the density of jobs already there, residents nearby and the cost of space.

## How it works

Jobs by sector (19 ANZSIC industries in the example, from the Census Working Population Profile). Each sector grows at its own rate and `relocation` (5%) of jobs move each year; moving and new jobs choose zones by a logit with a size term (the jobs already there, plus 5% of the sector's mean so firms can start somewhere new), pulled by access to workers, job density (agglomeration) and, for sectors that serve residents, population, and pushed by the cost of space. Weights and growth are lists, one per sector or one for all. `growth_shift` is added to every sector's growth: one number that can be uncertain, for faster or slower job growth overall. On zones smaller than a suburb, two settings keep the pulls from feeding themselves. `pull_radius` (0: the zone alone) measures job density and residents over every zone whose centre is within that distance, per hectare: a zone's own density depends on its size, and on a 1.7 ha SA1 each job raised its density, and so its pull, for the next (one CBD SA1 grew from 1,800 jobs to 61,000). A **capacity** caps the jobs a zone's floor space holds: `capacity` connected, or `capacity_factor` × the start's jobs + `capacity_per_ha` (both 0 by default: no limit). Zones take moving and new jobs only up to it; what full zones can't take goes to the next best in rounds, and what no zone has room for is spread over the capacity, in proportion to it. A connected capacity is read at the start.

Wired to the economy's jobs by sector (through [`transform/concord`](../../nodes/transform-concord/) when the classifications differ: ISIC to ANZSIC is built in), each sector's jobs follow the economy's change since the start in place of its growth rate. With the economy's wages a job by sector (`wage_per_job`), it gives the wages each zone's jobs pay (`wages`, at place of work).

With `capacity_follows`, a connected `capacity` is read every step, not only at the start (through a delayed connection from a space market's `job_capacity`, so it is taken from the first step); a zone's missing value keeps the capacity from the start's jobs.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs) or grid cells). |
| `global` | global layer | Run-wide values. |
| `initial_jobs` | \[f64; 3\] on zones | Jobs per sector at the start (e.g. Census W09 by industry, at place of work). Unconnected: jobs\_per\_zone, shared equally. |
| `labour_access` | f64 on zones | Access to workers now (from accessibility to population; delayed). |
| `population` | f64 on zones | Residents now (from population; delayed). |
| `price` | f64 on zones | Cost of space now, e.g. dwelling prices (from prices; delayed). |
| `sector_jobs` | \[f64; 3\] on global | The region's jobs by sector now, from the economy: each sector's jobs follow them relative to the start, in place of `growth`. Unconnected or missing: `growth`. |
| `capacity` | f64 on zones | Jobs the zone's floor space holds, read at the start, or every step with `capacity_follows` (unconnected or missing: capacity\_factor × the start's jobs + capacity\_per\_ha; no limit when both are 0). |
| `wage_per_job` | \[f64; 3\] on global | Wages a job by sector now (from the economy's `wage_per_job`), for the wages paid in each zone. |

## Outputs

| Port | Carries | |
|---|---|---|
| `jobs` | \[f64; 3\] on zones | Jobs per sector now. |
| `total_jobs` | f64 on zones | Jobs now, all sectors. |
| `job_density` | f64 on zones | Jobs per hectare now. |
| `region_jobs` | f64 on global | Jobs in the region. |
| `wages` | f64 on zones | Wages paid by the zone's jobs now, a year (at place of work): its jobs by sector times `wage_per_job`; NaN without it. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `access_weight` | `0.5` | Pull of access to workers, per sector. |
| `agglomeration` | `0.3` | Pull of the density of jobs already there, per sector. |
| `capacity_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Jobs a zone holds, as a multiple of its jobs at the start, when `capacity` isn't connected (0 with capacity\_per\_ha 0: no limit). Floor space is slow to change, so this is the growth it allows over the run. |
| `capacity_follows` | off | Read `capacity` every step, not only at the start: for a commercial space market's `job_capacity` (through a delayed connection, so it is taken from the first step). |
| `capacity_per_ha` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Jobs a hectare can take on top of capacity\_factor × the start's, so zones with few jobs can still gain some. (jobs/ha) |
| `cost_weight` | `0.3` | Push of the cost of space, per sector. |
| `growth` | `0.015` | Growth a year per sector (one number for all, or one per sector; Victorian employment grew about 1.5–2% a year in 2011–2021, ABS Labour Force). |
| `growth_shift` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Added to every sector's growth a year: one uncertain number for faster or slower job growth overall, keeping the sectors' differences. (1/yr) |
| `initial_scale` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Factor on the starting jobs (e.g. to start an earlier year from a later Census). |
| `jobs_per_zone` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 5000 | Jobs per zone when `initial_jobs` isn't connected. (jobs) |
| `population_weight` | `0` | Pull of residents nearby, per sector (high for shops, schools and health care). |
| `pull_radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Distance within which job density and residents are measured for the pulls (0: the zone alone). Use a few hundred metres on zones smaller than a suburb, so a zone's pull doesn't depend on its size. (m) |
| `relocation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Share of jobs moving each year (firm moves and turnover). (1/yr) |
| `sectors` | 3 | Number of sectors. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
