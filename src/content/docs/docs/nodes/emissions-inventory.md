---
title: "Emissions inventory (GPC)"
description: "The city's greenhouse inventory in the Global Protocol for Community-Scale Greenhouse Gas Emission Inventories' (GPC's) structure, from the emissions accounts of the models wired to it: by scope, by…"
editUrl: false
---

`emissions/inventory`

The city's greenhouse inventory in the Global Protocol for Community-Scale Greenhouse Gas Emission Inventories' (GPC's) structure, from the emissions accounts of the models wired to it: by scope, by sector and gas, with BASIC and BASIC+ totals, gases weighed by an IPCC assessment report's global warming potentials.

## How it works

The GPC inventory from the emissions accounts wired to it (`account_1` … `account_<count>`, each from an emitting model's `emissions_…` output; its port names the sub-sector and scope). A step's emissions are each account's fall over it; gases by `gwp`'s report (AR5 by default); totals by scope (scope 1 the territorial total), by sector as counted in BASIC+ (`stationary_energy`, `transport`, `waste`, `ippu`, `afolu`), by gas, and BASIC and BASIC+ by the GPC's Table 4.1 (energy generated for the grid, I.4.4, and waste brought in, III.n.3, in neither). Accounts that aren't emissions accounts, scopes the GPC lacks and an account wired twice are refused.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `account_1` | \[f64; 8\] on global | An emissions account (an emitting model's 'emissions\_…' output): its GPC sub-sector and scope come from its port's name. |
| `account_2` | \[f64; 8\] on global | An emissions account (an emitting model's 'emissions\_…' output): its GPC sub-sector and scope come from its port's name. |
| `account_3` | \[f64; 8\] on global | An emissions account (an emitting model's 'emissions\_…' output): its GPC sub-sector and scope come from its port's name. |
| `account_4` | \[f64; 8\] on global | An emissions account (an emitting model's 'emissions\_…' output): its GPC sub-sector and scope come from its port's name. |
| `account_5` | \[f64; 8\] on global | An emissions account (an emitting model's 'emissions\_…' output): its GPC sub-sector and scope come from its port's name. |

## Outputs

| Port | Carries | |
|---|---|---|
| `basic` | f64 on global | BASIC: stationary energy and transport (scopes 1 and 2) and waste (scopes 1 and 3), t CO₂-e a year. |
| `basic_plus` | f64 on global | BASIC+: BASIC with industrial processes and product use, agriculture, forestry and land use, and stationary energy's and transport's scope 3, t CO₂-e a year. |
| `scope_1` | f64 on global | Scope 1, the territorial total: everything emitted within the boundary, t CO₂-e a year. |
| `scope_2` | f64 on global | Scope 2: grid energy used within the boundary, t CO₂-e a year. |
| `scope_3` | f64 on global | Scope 3: networks' losses, journeys across the boundary and waste treated outside, t CO₂-e a year. |
| `total` | f64 on global | Every account wired, all scopes, t CO₂-e a year (counts I.4.4's generation and its users' scope 2 both). |
| `accounts` | f64 on global | Accounts read. |
| `stationary_energy` | f64 on global | stationary energy (as counted in BASIC+), t CO₂-e a year. |
| `transport` | f64 on global | transport (as counted in BASIC+), t CO₂-e a year. |
| `waste` | f64 on global | waste (as counted in BASIC+), t CO₂-e a year. |
| `ippu` | f64 on global | industrial processes and product use (as counted in BASIC+), t CO₂-e a year. |
| `afolu` | f64 on global | agriculture, forestry and other land use (as counted in BASIC+), t CO₂-e a year. |
| `by_gas` | \[f64; 8\] on global | Tonnes a year of each gas, every account (co2, ch4, n2o, hfcs, pfcs, sf6, nf3, and co2e for emissions known only as CO₂-e). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `count` | 5 | How many emissions accounts are wired (`account_1` on). |
| `gwp` | `ar5` | The IPCC assessment report whose 100-year global warming potentials weigh the gases. One of `ar4`, `ar5`, `ar6`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
