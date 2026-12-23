---
title: "Vehicle fleet"
description: "A region's light vehicles by class (petrol, diesel, hybrid, plug-in hybrid, battery electric) and age: survival by a Weibull curve, sales making up the vehicles wanted, split by dated shares or by a…"
editUrl: false
---

`fleet/vehicles`

A region's light vehicles by class (petrol, diesel, hybrid, plug-in hybrid, battery electric) and age: survival by a Weibull curve, sales making up the vehicles wanted, split by dated shares or by a logit on cost of ownership (calibrated to the start's shares), kilometres falling on vehicles by age, energy per km falling with vintage; petrol, diesel and charging electricity, tailpipe and charging emissions, and charging by hour of the year's typical day (at home in the evening, or a share in daylight). Steps yearly.

## How it works

Light vehicles by class (`classes`, `energy/vehicles.ron`'s form: petrol, diesel, hybrid, plug-in hybrid, battery electric) and age, from the start's `fleet` shares in a steady state of the survival curve (Weibull, `life`, `life_shape`). Each year sales make up the vehicles wanted (`vehicles`, or `people` × `per_person`) less those surviving, split by class by dated shares (`sales_shares`; classes not given share what is left as in `start_sales`) or by a logit on cost of ownership (`sales` = `logit`: price changing by its class's yearly change, fuel and charging over `years_of_use` at `petrol_price`, `diesel_price`, `electricity_price`; constants reproducing `start_sales` at the start; `cost_sensitivity`). Kilometres (`vkt`, or vehicles × `km_per_vehicle`) fall on vehicles by age (`km_decline`), energy per km by class and vintage; petrol, diesel and charging (÷ `charging_efficiency`), tailpipe emissions at the classes' fuels' factors and charging's at `grid_intensity` (GPC II.1, scopes 1 and 2), charging by hour at home in the evening or in daylight (`daytime_charging`). Steps yearly. `electric_km_share`: the share of kilometres on electricity (plug-in hybrids at their class's electric share), the road models' `ev_share`.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `vehicles` | f64 on global | Light vehicles wanted (registrations). Unconnected: people × `per_person`. |
| `people` | f64 on global | People in the region, where `vehicles` isn't connected. |
| `vkt` | f64 on global | Vehicle-kilometres in the step. Unconnected: vehicles × `km_per_vehicle`. |
| `grid_intensity` | f64 on global | Electricity's emissions, t CO₂-e per MWh (energy/grid's `intensity`). |

## Outputs

| Port | Carries | |
|---|---|---|
| `stock` | \[f64; 5\] on global | Vehicles by class (the classes' order: petrol, diesel, hybrid, plug-in hybrid, battery electric for the built-in ones). |
| `sales` | \[f64; 5\] on global | New vehicles in the step by class. |
| `vehicles_total` | f64 on global | Vehicles. |
| `electric_sales_share` | f64 on global | The share of new vehicles that plug in (driven partly or wholly on electricity). |
| `electric_share` | f64 on global | The share of vehicles that plug in. |
| `vkt_total` | f64 on global | Vehicle-kilometres in the step. |
| `petrol` | f64 on global | Petrol used in the step, litres. |
| `diesel` | f64 on global | Diesel used in the step, litres. |
| `charging` | f64 on global | Electricity for charging in the step, MWh (at the plug). |
| `hourly_charging` | \[f64; 24\] on global | Charging by hour of the step's typical day, MW. |
| `tailpipe_t` | f64 on global | Tailpipe emissions in the step, t CO₂. |
| `charging_t` | f64 on global | Charging's emissions in the step, t CO₂-e. |
| `tailpipe_kg_per_km` | f64 on global | Tailpipe emissions per vehicle-km, kg (emissions/vkt\_energy's `fleet_kg_per_km`). |
| `mean_age` | f64 on global | The vehicles' mean age, years. |
| `electric_km_share` | f64 on global | The share of the step's kilometres driven on electricity (battery electric vehicles', and plug-in hybrids' at their class's electric share): air/road\_emissions' and noise/road's `ev_share`. |
| `emissions_ii_1_s1` | \[f64; 8\] on global | Emissions, GPC II.1, scope 1: fuel burnt by light vehicles (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_ii_1_s2` | \[f64; 8\] on global | Emissions, GPC II.1, scope 2: electricity charging light vehicles (tonnes of each gas, less what has gone to the atmosphere). |
| `atmosphere` | \[f64; 8\] on global | Emissions to the atmosphere, tonnes of each gas. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `charging_efficiency` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.88 | The battery's energy over the electricity at the plug. |
| `classes` |  | Vehicle classes: a .ron file (energy/vehicles.ron's form). Empty: the built-in neutral ones. |
| `cost_sensitivity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | The logit's sensitivity to cost of ownership, per thousand of the graph's currency. (per 1000) |
| `daytime_charging` | `0` | The share of charging in daylight (at work, or at home from the panels) by date; the rest at home in the evening. |
| `diesel_price` | `1.8` | Diesel's price per litre by date. |
| `electricity_price` | `0.25` | Charging's price per kWh by date. |
| `fleet` | see the app | The fleet's shares by class at the start: `class = share` separated by commas. |
| `grid_t_per_mwh` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.48 | Electricity's emissions where `grid_intensity` isn't connected. (t/MWh) |
| `km_decline` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | How much less an older vehicle is driven, a year of age. (1/yr) |
| `km_per_vehicle` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 12000 | Kilometres a vehicle a year, where `vkt` isn't connected. (km/yr) |
| `life` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 20 | The survival curve's scale (Weibull λ): about the age by which 63% have gone. (yr) |
| `life_shape` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | The survival curve's shape (Weibull k). |
| `people` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 100000 | People, where `people` isn't connected. (people) |
| `per_person` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Vehicles per person, where `vehicles` isn't connected. |
| `petrol_price` | `1.8` | Petrol's price per litre by date (cost of ownership). |
| `sales` | `shares` | How sales split by class: by `sales_shares` over time (the start's where none is given), or by a logit on cost of ownership. One of `shares`, `logit`. |
| `sales_shares` |  | New vehicles' shares by class and date: `battery_electric: 2025 = 0.05, 2035 = 0.5; hybrid: …`; classes not given share what is left as at the start. |
| `start_sales` | see the app | New vehicles' shares by class at the start. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `years_of_use` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 8 | The years of fuel counted in cost of ownership. (yr) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
