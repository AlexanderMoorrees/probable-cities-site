---
title: "Synthesise firms"
description: "Establishments by industry and size from jobs by zone and industry (CLUE's blocks, the Census place of work, the US LODES): each zone's jobs in an industry are split into establishments whose sizes…"
editUrl: false
---

`generate/firms`

Establishments by industry and size from jobs by zone and industry (CLUE's blocks, the Census place of work, the US LODES): each zone's jobs in an industry are split into establishments whose sizes follow a Zipf law (the share with at least s jobs falls as s^-shape; Axtell 2001 finds shape near 1), so every zone and industry keeps its jobs exactly. Given buildings, each establishment goes to one in its zone whose use suits its industry, larger establishments to larger buildings.

## How it works

Establishments by industry and size from jobs by zone and industry (CLUE's blocks, or the Census place of work by SA2): each zone's jobs in an industry are split into establishments drawn from a Zipf law (P(size ≥ s) = s^-`shape`, shape 1 after Axtell 2001), the last taking what's left, so jobs by zone and industry are kept exactly; given `mean_size`, the shape is fitted to it. Given buildings, each goes to one in its zone whose use suits its industry (`uses`, the same form as the population's `types`), larger establishments to taller buildings. CLUE also publishes establishments by size and industry ([Business establishments and jobs by business size and industry](https://discover.data.vic.gov.au/dataset/business-establishments-and-jobs-data-by-business-size-and-clue-industry-in-municipality)), which would set `mean_size` and check the size bands; it isn't in the example data yet.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | zone layer | The zones the jobs are counted in (CLUE blocks, SA2s, US census blocks). |
| `jobs` | f64 on zones | Jobs by industry in each zone (a list per zone, in the order of `industries`; missing parts as 0). |
| `buildings` | building layer | Buildings to place the establishments in (CLUE's, or OpenStreetMap's, say), in the zones' coordinates. Without them, establishments are at random places in their zone. |

## Outputs

| Port | Carries | |
|---|---|---|
| `firms` | firm layer | Synthetic establishments, at their building or at random places in their zone. |
| `industry` | category on firms | Each establishment's industry. |
| `jobs` | f64 on firms | Its jobs. |
| `zone` | category on firms | Its zone. |
| `building` | f64 on firms | The building it's in (row of the buildings; NaN if not placed in one). |
| `placement` | category on firms | How it was placed: in a building of a use suiting its industry, of another use (none of its use in its zone), or at a random place in its zone. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `building_size` |  | The buildings' size column (floor area, floors): larger establishments go to larger buildings, by rank, within each zone and use. Empty: at random. |
| `building_use` |  | The buildings' use column (e.g. predominant\_space\_use). |
| `industries` |  | The industries, in the order of the jobs' parts, separated by commas, quoted where a name holds a comma: '"Agriculture, Forestry and Fishing", Mining, ...'. |
| `mean_size` | 0 | Jobs per establishment on average, if known (CLUE's, ABS business counts or US County Business Patterns): the shape is fitted to it. 0: use `shape`. |
| `shape` | 1 | The Zipf exponent of establishment sizes: smaller, more large establishments (ignored if `mean_size` is set). |
| `smallest` | 1 | The smallest establishment, in jobs. |
| `uses` |  | Which buildings hold which industries, separated by ';': the buildings' uses, '=', the industries (alternatives joined by '\|'), and optionally 'by \<column>', the buildings' column that shares a zone's establishments among them (floors, say). 'Office = Financial and Insurance Services \| Professional, Scientific and Technical Services by number\_of\_floors\_above\_ground; Retail - Shop = Retail Trade'. Buildings of other uses hold none. |
| `zone_key` |  | A column of the zones naming each (e.g. block\_id), for the outputs' `zone` (empty: zone numbers). |
