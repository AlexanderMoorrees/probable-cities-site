---
title: "Food system"
description: "Food demand by group, food lost and wasted, local farmland's production and access to supermarkets."
editUrl: false
---

`food/system`

Food demand by group, food lost and wasted, local farmland's production and access to supermarkets. Demand is each group's supply a person (a food balance sheet; FAOSTAT's world in 2023 as the neutral default) × people; losses between harvest and retail each group's share lost; waste at retail, in food service and in homes a person's (UNEP's Food Waste Index 2024), households' by zone for waste/municipal. Local farms grow on each zone's cropland and grassland (land cover's shares × the zone's area, or hectares given), each group a share of its land at its yield, against demand for self-sufficiency. Access: the straight-line distance from each zone's centre to the nearest supermarket on the `supermarkets` layer (or a distance given); people beyond the USDA's thresholds (urban zones 1 mile, or half a mile; rural zones 10 miles) have low access. The groups are a .ron file: food/groups.ron's are the world's, to replace with a region's.

## How it works

Demand: people × each group's food supply a person (FAOSTAT world 2023; `food/groups.ron`, or a region's) × `demand_index`; losses before the shop by group; waste at retail, food service and home a person (UNEP 2024) × `waste_index`, households' by zone. Local production: cropland and grassland (given, or `cover`'s WorldCover shares × the zones' areas) shared between the groups grown on them × their yields, counted up to demand by group (`self_sufficiency`). Access: the distance to the nearest supermarket (`distance` connected, a network's; else straight-line from zone centres to the `supermarkets` layer's facilities (of `facility_type` where its `type` is connected), in the layers' units, which must agree: use a projected system in metres), low access beyond `urban_distance` (a mile; `urban_distance_half`, half a mile) in urban zones (`urban`, or `urban_density` people a km² or more) and `rural_distance` (ten miles) in rural ones, the USDA's measures (declared the United States' values); `mean_distance` over the people with a supermarket within reach.

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells); polygons give their area. |
| `supermarkets` | layer | Supermarkets (points; a facility layer, OpenStreetMap's amenities say), for the straight-line distance to the nearest, in the layers' units: give both a projected coordinate system in metres. |
| `global` | global layer | Run-wide values. |
| `people` | f64 on zones | People. |
| `cover` | \[f64; 11\] on zones | Land cover as shares of WorldCover's eleven classes (city/land\_cover's `cover`), for cropland and grassland. |
| `cropland` | f64 on zones | Cropland, ha. Missing: `cover` × the zone's area (none without either). |
| `grassland` | f64 on zones | Grassland (pasture), ha. Missing: `cover` × the zone's area. |
| `distance` | f64 on zones | The distance to the nearest supermarket, m (a network's, say; missing: none within reach). Unconnected: from the `supermarkets` layer. |
| `urban` | f64 on zones | 1 for an urban zone, 0 for a rural one. Missing: urban at `urban_density` or more. |
| `type` | category on supermarkets | Each facility's type, for `facility_type`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `demand` | f64 on zones | Food demand in the step, t. |
| `household_waste` | f64 on zones | Households' food waste in the step, t (for waste/municipal's `food_waste`). |
| `distance` | f64 on zones | The distance to the nearest supermarket, m (missing: none, or access not measured). |
| `low_access` | f64 on zones | People with low access: beyond 1 mile of a supermarket in urban zones, 10 miles in rural ones. |
| `low_access_half` | f64 on zones | People beyond half a mile of a supermarket in urban zones, 10 miles in rural ones. |
| `demand_by_group` | \[f64; 12\] on global | Food demand by group in the step, t (the groups' order: cereals, roots, sugar, pulses\_nuts, oils, vegetables, fruit, meat, eggs, dairy, fish, other for the built-in ones). |
| `production_by_group` | \[f64; 12\] on global | Local production by group in the step, t. |
| `self_sufficiency_by_group` | \[f64; 12\] on global | Local production ÷ demand by group. |
| `demand_total` | f64 on global | Food demand in the step, t. |
| `production_total` | f64 on global | Local production in the step, t. |
| `self_sufficiency` | f64 on global | Local production ÷ demand, by weight, every group (each group's production counted up to its demand). |
| `losses` | f64 on global | Food lost between harvest and retail in the step, t. |
| `retail_waste` | f64 on global | Food wasted at retail in the step, t. |
| `food_service_waste` | f64 on global | Food wasted in food service in the step, t. |
| `household_waste_total` | f64 on global | Food wasted in homes in the step, t. |
| `low_access_share` | f64 on global | The share of people with low access (1 mile urban, 10 miles rural). |
| `low_access_half_share` | f64 on global | The share of people beyond half a mile urban, 10 miles rural. |
| `mean_distance` | f64 on global | People's mean distance to the nearest supermarket, m, of those with one within reach (missing: none). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `demand_index` | `1` | Food demand a person by date relative to the groups' supply (linear). |
| `facility_type` | `supermarket` | Only facilities of this type count, where `type` is connected (case ignored). Empty, or `type` unconnected: every facility on the layer. |
| `food_service_waste` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 36 | Food wasted in food service a person a year. (kg/year) |
| `groups` |  | Food groups: a .ron file (food/groups.ron's form). Empty: the built-in world ones. |
| `household_waste` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 79 | Food wasted in homes a person a year. (kg/year) |
| `people` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2500 | People per zone where `people` isn't connected. (people) |
| `retail_waste` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 17 | Food wasted at retail a person a year. (kg/year) |
| `rural_distance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 16093.44 | Beyond this distance a rural zone's people have low access. (m) |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `urban_density` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 386 | Zones this dense or denser are urban where `urban` isn't connected (zones without an area are urban). (people/km²) |
| `urban_distance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1609.344 | Beyond this distance an urban zone's people have low access. (m) |
| `urban_distance_half` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 804.672 | The nearer urban threshold, for `low_access_half`. (m) |
| `waste_index` | `1` | Food waste by date relative to the rates (linear; 0.5 by 2030 halves it). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
