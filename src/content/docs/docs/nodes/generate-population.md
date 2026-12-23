---
title: "Synthesise population"
description: "Synthetic households and people, zone by zone: survey households and their people (VISTA or the US NHTS, say) reweighted so that together they match each zone's Census tables at the household level…"
editUrl: false
---

`generate/population`

Synthetic households and people, zone by zone: survey households and their people (VISTA or the US NHTS, say) reweighted so that together they match each zone's Census tables at the household level and the person level at once (iterative proportional updating), then drawn as whole records, so each household keeps its people and their relationships. Each table is an input on the zones, a list of counts, one per bin. The fit to every table, and to tables held out as checks beside households drawn without the constraints, shows in the report.

## How it works

Households and people, zone by zone, from survey records (VISTA's households and their people): reweighted by iterative proportional updating (Ye et al. 2009) to match each zone's household tables and person tables together, then drawn as whole households, swapped one for another while that brings the counts closer, so every household keeps its people and their relationships. Tables are inputs on the zones, one count per bin (`hh_size = hhsize: 1, 2, 3, 4, 5, 6+`, `males = age: 0-4, ..., 85+ where sex = M`); the first household table sets each zone's households. Person tables count everyone, people in non-private dwellings too: `scale_people` scales them to the people the first table implies. Tables held out as checks (`check_household_tables`) are compared with the synthetic population and with households drawn independently of the constraints. Given buildings, households are **placed** in their zone in buildings of their type (`types`: `House/Townhouse = Separate House | Terrace/Townhouse; Residential Apartment = Flat or Apartment by number_of_floors_above_ground`), on their tenure first where the buildings say (`tenures`; CLUE's don't), larger households in larger buildings by rank; a zone's households of a type are shared among its buildings of that type by the `by` column, or held to `capacity`.

99.7% of households are in a CLUE building of their type (3,332 in 2,887 of the 2,969 houses and townhouses; 1,402 in 90 of the 96 apartment buildings), and the rest in their SA1's other buildings; household size and the building's floors have a rank correlation of 0.42 among houses.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | zone layer | The zones the tables are for (SA1s, or US block groups, say). |
| `seed_households` | household layer | Survey households (records, without locations). |
| `seed_people` | person layer | Their people, each with their household's id. |
| `dwellings` | building layer | Buildings to place the households in (CLUE's, or OpenStreetMap's, say), points or footprints in the zones' coordinates. Without them, households are at random places in their zone. |

## Outputs

| Port | Carries | |
|---|---|---|
| `households` | household layer | Synthetic households, at their building, or at random places in their zone. |
| `zone` | category on households | Each household's zone. |
| `seed` | f64 on households | The seed household it copies (row of the seed households). |
| `dwelling` | f64 on households | The building it's in (row of the buildings; NaN if not placed in one). |
| `placement` | category on households | How it was placed: in a building of its type, of another type (none of its type in its zone had room), or at a random place in its zone. |
| `number` | f64 on households | The household's number in the whole synthetic population, the same in a sample of it (so samples can be compared). |
| `people` | person layer | Synthetic people, at their household's place. |
| `household` | f64 on people | Each person's household (row of the synthetic households). |
| `person_zone` | category on people | Each person's zone. |
| `person_number` | f64 on people | The person's number in the whole synthetic population. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `capacity` |  | The buildings' column of how many households each holds (dwellings). Empty: each zone's households of a type are shared among its buildings of that type, so everyone has a place. |
| `check_household_tables` |  | Household tables to check against, not constraints: how well the synthetic households reproduce them, beside households drawn independently. |
| `check_person_tables` |  | Person tables to check against, the same way. |
| `dwelling_size` |  | The buildings' size column (bedrooms, floor area, floors): larger households go to larger buildings, by rank, within each zone and type. Empty: at random. |
| `dwelling_tenure` |  | The buildings' tenure column. |
| `dwelling_type` |  | The buildings' type column (e.g. predominant\_space\_use). |
| `household_categories` |  | Seed household category columns to copy. |
| `household_id` |  | Seed households' id column (e.g. hhid). |
| `household_numbers` |  | Seed household number columns to copy onto the synthetic households. |
| `household_size` |  | The seed households' size column (empty: their number of people). |
| `household_tables` |  | Household tables, separated by ';': `name = column: bins`. Bins are numbers ('1, 2, 3, 6+', ranges '0-4'), or labels ('Separate House, Flat or Apartment', alternatives joined by '\|'). Each becomes an input on the zones with one count per bin, in order. The first gives the households in each zone, which the others are scaled to. |
| `household_tenure` |  | The seed households' tenure column (e.g. owndwell). |
| `household_type` |  | The seed households' type column (e.g. dwelltype). |
| `iterations` | 300 | Most sweeps of the fitting. |
| `person_categories` |  | Seed person category columns to copy. |
| `person_household` |  | Seed people's column giving their household's id (e.g. hhid). |
| `person_numbers` |  | Seed person number columns to copy onto the synthetic people. |
| `person_tables` |  | Person tables, the same way, counting a household's people: `males = age: 0-4, 5-14, 15-19 where sex = M`. |
| `sample` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Keep this share of the households, with all their people: agents at a sampling rate, each standing for 1 ÷ it. Samples are nested (those kept at 10% are among those kept at 20%), and the layers say their rate, so sums taken from them stand for everyone. |
| `scale_people` | `households` | Person tables count everyone, people in hospitals, halls and other non-private dwellings too, who aren't in any household, and usual residents may differ from those counted on Census night. Each zone's person tables are scaled by one factor: `households`, so the first person table (with those of its column split by a filter, as males and females by age) adds up to the people the first household table implies (each bin's households times the seed households' mean size in that bin); `inputs`, by `people_total` over `people_all`; `none` leaves them. The first person table should count everyone. One of `households`, `inputs`, `none`. |
| `seed_weight` |  | Seed households' weight column, to start from (empty: equal). |
| `tenures` |  | Tenures matched between buildings and households, the same way (`Owner occupied = Fully Owned \| Being Purchased; Rented = Being Rented`): households go to buildings of their own tenure first. Empty: not matched (CLUE's buildings don't say). |
| `types` |  | Which buildings hold which households, by type, separated by ';': the buildings' labels, '=', the households' (alternatives joined by '\|'), and optionally 'by \<column>', the buildings' column that shares a zone's households among them when they have no capacity (floors, say; otherwise equally). 'House/Townhouse = Separate House \| Terrace/Townhouse; Residential Apartment = Flat or Apartment by number\_of\_floors\_above\_ground'. Buildings of other types hold none. |
| `zone_key` |  | A column of the zones naming each (e.g. SA1\_CODE21), for the outputs' `zone` (empty: zone numbers). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
