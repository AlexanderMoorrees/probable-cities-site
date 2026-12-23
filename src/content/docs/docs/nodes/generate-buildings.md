---
title: "Buildings generator"
description: "Gives models a generator that places and masses a building on a site: a type from the typology library ('typologies') the envelope and site allow, weighted by era, by the types of reference buildings…"
editUrl: false
---

`generate/buildings`

Gives models a generator that places and masses a building on a site: a type from the typology library (`typologies`) the envelope and site allow, weighted by era, by the types of reference buildings built nearby in recent years and by the floors around it, placed behind its setbacks. Unconnected, models scale the site to the footprint.

## How it works

Places and masses a building on a site within its envelope, from a typology library (`typologies` names a shipped library or a file of the same form; `typologies/melbourne.ron`, the default, holds Melbourne's seven types): detached houses (1–2 floors, covering 45%), terraces and townhouses (2–3, 60%, from a 4.5 m frontage, built to their side boundaries, a house per 6 m of frontage of at least 80 m²), walk-up flats (3–4, 55%, 85 m² a dwelling), mid-rise (5–12, 70%, 90 m²), towers (13–40, 60%), low shops and offices (1–3, 75%, to their side boundaries) and sheds (one 8 m floor, 60%), each with the narrowest frontage and smallest site it needs, the uses it serves and the years it was built in. Types the site and envelope allow are weighted by era (a twentieth outside it), by the share of each type among reference buildings built within `era_years` (15) before within `radius` (800 m), by how near their usual floors are to the median floors of the buildings around it now, and by how near their floor area is to what the developer wants; one is drawn. On a site smaller or narrower than every type allowed usually needs, the types its use and envelope allow are weighted the same way; with no buildable land, nothing is proposed, and [`construction/projects`](../../nodes/construction-projects/) starts no project there. The front is the edge nearest a street; the building sits behind the front, side and rear setbacks (terraces and shops behind the front and rear only: party walls, which ResCode allows as walls on boundaries): a house a centred rectangle at the front setback, others filling the buildable land from the front back to their coverage. Floors are drawn within the type's range and the envelope, no more than the developer's floor area needs at the type's coverage, weighted by how near they are to the neighbours' median floors and by how much of that floor area they reach, and cut back until the floor area fits the envelope.

## Inputs

| Port | Carries | |
|---|---|---|
| `reference` | layer | Buildings whose types weight the choice (points or footprints). |
| `floors` | f64 on reference | Floors above ground. |
| `use` | category on reference | What the building is used for (labels listed in `residential` and `industrial`). |
| `dwellings` | f64 on reference | Dwellings in it. |
| `year` | f64 on reference | The year it was built. |

## Outputs

| Port | Carries | |
|---|---|---|
| `buildings` | generator | Places and masses buildings. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `era_years` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Reference buildings count if built within this many years before the request. (years) |
| `industrial` | see the app | Uses that are factories and warehouses. |
| `radius` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 800 | How far around a site reference buildings count. (m) |
| `residential` | see the app | Uses that are dwellings (comma-separated labels, any case). |
| `typologies` | `melbourne` | Building types: a library shipped with the app (melbourne: Greater Melbourne's seven common types, typologies/melbourne.ron), or `file` for `typologies_file`. One of `melbourne`, `file`. |
| `typologies_file` |  | A typology library file (relative to the graph), when `typologies` is `file`. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
