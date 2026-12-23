---
title: "Facilities"
description: "Facilities in a generated city: schools, kindergartens, doctors, clinics, pharmacies, hospitals, libraries, supermarkets and depots as points with their kind and capacity."
editUrl: false
---

`city/facilities`

Facilities in a generated city: schools, kindergartens, doctors, clinics, pharmacies, hospitals, libraries, supermarkets and depots as points with their kind and capacity. Each district gets each kind at its profile's density (per 1,000 residents, learned from OpenStreetMap's amenities) or the node's, rounded by chance, on blocks whose zones suit the kind, spread out as catchments are.

## How it works

Facilities placed by the profiles' densities (learned from OpenStreetMap's amenities by [`profile/learn`](../../nodes/profile-learn/)) or the node's, on blocks whose zones suit them; each mesh block's WorldCover shares around its land use's composition. City nodes' `schema` is `melbourne`, `neutral` or a schema file.

Schools with a type (`school_types`), a sector (`school_public`) and places at primary and secondary (`places`, by `school_capacities` when given), and candidate sites (`candidates`, `candidate_districts`, `candidate_school_types`) not in service until a planner opens them.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Blocks with their district, profile and zone (from [`city/planning`](../../nodes/city-planning/)). |
| `sa1` | layer | Census zones with their district and residents (from [`city/census`](../../nodes/city-census/)). |

## Outputs

| Port | Carries | |
|---|---|---|
| `facilities` | facility layer | The facilities (points). |
| `kind` | category on facilities | What the facility is (school, doctors, supermarket, …). |
| `capacity` | f64 on facilities | Its capacity (missing: none given). |
| `district` | category on facilities | The district it is in. |
| `school_type` | category on facilities | A school's type: primary, secondary or combined (empty: not a school). |
| `public` | f64 on facilities | 1 for a government school, 0 for a non-government one (missing: not a school). |
| `places` | \[f64; 2\] on facilities | A school's places at primary and secondary (missing: not a school). |
| `opened` | f64 on facilities | 9999 for a candidate site (not in service until a planner opens it); missing: open. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `candidate_districts` |  | Districts that get candidate sites (names separated by commas; empty: every district). |
| `candidate_school_types` |  | Candidate school sites' types as shares (`primary = 0.5, secondary = 0.5`), shared out exactly over a district's candidates; they are government schools. Empty: `school_types`. |
| `candidates` |  | Candidate sites by kind per district (`school = 3`), not in service (`opened` 9999) until a facility planner opens them; placed as the others are, beyond them. Empty: none. |
| `capacities` | see the app | Capacity by kind (places, practitioners, beds; 0: none given): `kind = value` separated by commas. |
| `combined_primary` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5384615384615384 | Share of a combined school's places at primary. |
| `densities` | see the app | Facilities per 1,000 residents by kind, where a district's profile has none: `kind = value` separated by commas. |
| `districts` |  | Only these districts (names separated by commas; empty: every district). |
| `kinds` | see the app | The kinds of facility to place (OpenStreetMap's amenity names). |
| `profiles` | `profiles/greater_melbourne_lgas.ron` | The profile file (relative to the graph). |
| `schema` | `melbourne` | Names of the layers and columns written, and the zone codes: melbourne, as Melbourne's data names them (the ABS's Census columns and mesh blocks, Vicmap Planning's zones, CLUE's buildings; schemas/melbourne.ron), neutral (persons, dwellings, zone, land\_use, ...; zones residential, mixed\_use, commercial, park, ...), or a schema file of your own (.ron, beside the graph) mapping the neutral names and zone codes to your region's. |
| `school_capacities` |  | Places by type of school (`primary = 450, secondary = 1000`); empty: every school the kind's capacity. |
| `school_public` | see the app | The share of each type of school that is a government school: `type = share`. |
| `school_types` | `primary = 0.66, secondary = 0.34` | Schools' types as shares of the schools placed: `primary`, `secondary` and `combined` (both levels) = share, separated by commas. |
| `seed` | 1 | The city's seed: the same seed and parameters make the same city in any graph. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
