---
title: "Municipal waste"
description: "Household and commercial waste, its bins and where it goes, landfill space and methane."
editUrl: false
---

`waste/municipal`

Household and commercial waste, its bins and where it goes, landfill space and methane. Households throw out each material at a rate a person (garden waste: a garden), scaled by income to a power and a dated index; deposit schemes take back a share of containers. The services each zone's households have sort the rest into bins (each takes its capture of what is left of each material, plus its contamination; the residual bin takes the rest), and bins go to recovery, processing or landfill within facilities' capacities, a share of what would be landfilled burnt for energy. Commercial and industrial waste comes from jobs or follows the economy's output, the levy moving the share recovered. Landfill space runs down by the volume a tonne takes; methane comes from the IPCC's first-order decay of what has been landfilled, before the run too (its history), less what is captured and oxidised. The system (materials, bins, services) is a .ron file: waste/municipal.ron's is a high-income city's, to replace with a region's. Waste goes through the ledger, emissions to the GPC's waste accounts (III.1–III.3). Run it yearly.

## How it works

Households' waste by material: the system file's rates (a person, or a garden for garden waste; `waste/municipal.ron` built in, or a region's: its materials, bins and services) × people (or gardens: `gardens`, else households × `garden_share`) × (income ÷ `reference_income`)^`income_elasticity` × `generation_index` by date, less what deposits return (`deposit`, by material and date); households' food waste from `food_waste` ([`food/system`](../../nodes/food-system/)'s) where connected. Services sort it in the file's order, each taking its captures of what is left from the households it reaches (`coverage` by zone, or the `coverage` and `coverage_dates` parameters), its bin's contamination from what would otherwise be residual; the residual bin takes the rest. Bins' fates: landfilled, recovered (its target materials at `recovered`, the rest landfilled) or processed (composted or digested), within `recovery_capacity` and `processing_capacity` by date (the excess landfilled); `wte_share` of what would be landfilled burnt within `wte_capacity`. Businesses' waste: jobs × `ci_per_job` (following the economy's `output` from the start's where connected), a share recovered rising with the levy above `levy_reference` at `levy_response`; `other_landfill` landfilled beside it. Landfill methane by first-order decay (IPCC 2006 vol. 5 ch. 3: each material's degradable carbon decaying at its class's rate for `climate`; `docf`, `mcf`, `methane_fraction`, `oxidation`, `delay`; deposits spread through each step; `history` before the run, the start's mix), `capture` by date; composting's methane and nitrous oxide (`compost_ch4`, `compost_n2o`); fossil CO2 from what is burnt. Landfill space (`airspace`, `airspace_added` by date) runs down at `volume_per_tonne`; `landfill_life` at the step's rate, `year_full` when it ran out while it is out (`space_left` below 0 after; space added again resets it; space added in a step counts from its start). The start's record carries the history's last year of methane; a history with nothing landfilled at the start takes other waste's carbon. Waste through the ledger, emissions to the GPC accounts (III.1–III.3, scope 1 with `inside`, else 3) and money (bin costs a tonne, the levy).

## Inputs

| Port | Carries | |
|---|---|---|
| `zones` | layer | Zones (councils, census areas (SA2s, US tracts, England's LSOAs), blocks or grid cells). |
| `global` | global layer | Run-wide values. |
| `households` | f64 on zones | Households (or residential premises) served. |
| `people` | f64 on zones | People. |
| `gardens` | f64 on zones | Dwellings with a garden (houses). Missing: households × `garden_share`. |
| `income` | f64 on zones | Income (a household's, or an index), for waste's income gradient. Missing: the reference income (no gradient). |
| `food_waste` | f64 on zones | Households' food waste in the step, t (food/system's `household_waste`): replaces the system's `food`. Missing: the system's rate. |
| `coverage` | \[f64; 5\] on zones | The share of households served by each service, in the system's order (the built-in one's: glass, recycling, garden, food, hard\_waste). Missing: `coverage` and `coverage_dates`. |
| `jobs` | f64 on zones | Jobs, for commercial and industrial waste. |
| `output` | f64 on global | The economy's output (economy/input\_output's `total_output`, a year): commercial and industrial waste follows it from the start's. Missing: jobs × `ci_per_job`. |
| `levy` | f64 on global | The landfill levy, a tonne (a policy control). |
| `other_landfill` | f64 on global | Other waste landfilled in the same landfills in the step, t (construction and demolition residues, other regions'). Missing: `other_landfill` a year. |

## Outputs

| Port | Carries | |
|---|---|---|
| `generated` | f64 on zones | Household waste generated in the step, t. |
| `collected` | \[f64; 5\] on zones | Household waste collected in each bin in the step, t (the system's bins, in order: garbage, recycling, organics, glass, hard\_waste for the built-in one). |
| `diverted` | f64 on zones | Household waste kept from landfill in the step (recovered, processed, returned for deposits), t, before facilities' capacities. |
| `ci` | f64 on zones | Commercial and industrial waste generated in the step, t. |
| `generated_total` | f64 on global | Household waste generated in the step, t. |
| `collected_total` | \[f64; 5\] on global | Household waste collected in each bin in the step, t. |
| `per_household` | \[f64; 5\] on global | Collected in each bin a household, kg a year at the step's rate. |
| `per_person` | f64 on global | Household waste generated a person, kg a year at the step's rate. |
| `deposit_returned` | f64 on global | Containers returned for their deposits in the step, t. |
| `recovered` | f64 on global | Waste recovered (household, returned containers and commercial) in the step, t. |
| `processed` | f64 on global | Organics composted or digested in the step, t. |
| `energy_recovered` | f64 on global | Waste burnt for energy in the step, t. |
| `landfilled` | f64 on global | Waste landfilled in the step (household, commercial and other), t. |
| `household_landfilled` | f64 on global | Household waste landfilled in the step, t. |
| `diversion` | f64 on global | The share of household waste kept from landfill in the step. |
| `ci_total` | f64 on global | Commercial and industrial waste generated in the step, t. |
| `ci_landfilled` | f64 on global | Commercial and industrial waste landfilled in the step, t. |
| `other_landfilled` | f64 on global | Other waste landfilled in the step, t. |
| `space_left` | f64 on global | Landfill space left at the end of the step, m³; below 0 once full, by the space the waste landfilled since would have needed (0 where `airspace` is 0). |
| `landfill_life` | f64 on global | Years the space left lasts at the step's rate of filling (at most 1,000; 0 once full or not tracked). |
| `year_full` | f64 on global | When the space ran out, while it is out (decimal year; 9999: space left; space added again resets it). |
| `methane` | f64 on global | Methane landfills made in the step, t. |
| `methane_captured` | f64 on global | Methane captured (flared or burnt for energy) in the step, t. |
| `methane_emitted` | f64 on global | Methane from landfills to the atmosphere in the step, t. |
| `emissions` | f64 on global | Waste's emissions in the step (landfill methane, composting's methane and nitrous oxide, fossil CO2 burnt), t CO2-e by `gwp`. |
| `cost` | f64 on global | Collection and disposal's cost to councils in the step (`bin_costs` and the levy on household waste landfilled), in the graph's currency. |
| `generated_year` | f64 on global | Household waste generated over the last year, t. |
| `landfilled_year` | f64 on global | Waste landfilled over the last year, t. |
| `emissions_year` | f64 on global | Waste's emissions over the last year, t CO2-e. |
| `methane_year` | f64 on global | Methane emitted over the last year, t. |
| `households` | f64 on global | Household waste generated, t. |
| `businesses` | f64 on global | Commercial and industrial waste generated, t. |
| `other_waste` | f64 on global | Other waste brought to the landfills, t. |
| `landfill` | f64 on global | Waste landfilled over the run, t. |
| `recovered_to` | f64 on global | Waste recovered, t. |
| `processed_to` | f64 on global | Organics composted or digested, t. |
| `energy_to` | f64 on global | Waste burnt for energy, t. |
| `emissions_iii_1_s1` | \[f64; 8\] on global | Emissions, GPC III.1, scope 1: landfills' methane (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_iii_1_s3` | \[f64; 8\] on global | Emissions, GPC III.1, scope 3: landfills' methane, outside the boundary (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_iii_2_s1` | \[f64; 8\] on global | Emissions, GPC III.2, scope 1: composting and digestion (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_iii_2_s3` | \[f64; 8\] on global | Emissions, GPC III.2, scope 3: composting and digestion, outside the boundary (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_iii_3_s1` | \[f64; 8\] on global | Emissions, GPC III.3, scope 1: waste burnt (tonnes of each gas, less what has gone to the atmosphere). |
| `emissions_iii_3_s3` | \[f64; 8\] on global | Emissions, GPC III.3, scope 3: waste burnt, outside the boundary (tonnes of each gas, less what has gone to the atmosphere). |
| `atmosphere` | \[f64; 8\] on global | Emissions to the atmosphere, tonnes of each gas. |
| `public` | f64 on global | The public purse: money spent from it less money collected, in the graph's currency. |
| `operating` | f64 on global | Operating costs, in the graph's currency. |
| `revenue` | f64 on global | Money collected (less what has gone to the public purse), in the graph's currency. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `airspace` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Landfill space at the start (0: not tracked). (m³) |
| `airspace_added` |  | Landfill space added by date (new cells approved), m³: `year = m³, …`, each added when the run reaches it. |
| `bin_costs` |  | Collection and disposal's cost a tonne by bin, `bin = cost` (unnamed: 0), in the graph's currency. |
| `capture` | `0` | The share of the methane landfills make that is captured, by date (linear). |
| `ci_doc` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Degradable organic carbon in commercial and industrial waste landfilled, a share of its weight. |
| `ci_fossil_co2` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Fossil CO2 a tonne of commercial and industrial waste burnt. (t/t) |
| `ci_per_job` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.5 | Commercial and industrial waste a job a year. (t/year) |
| `ci_recovery` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The share of commercial and industrial waste recovered at the reference levy. |
| `climate` | `temperate_dry` | The climate, for the IPCC's default decay rates (temperate: mean temperature up to 20 °C, dry where rain is less than potential evaporation; tropical: dry under 1,000 mm of rain). One of `temperate_dry`, `temperate_wet`, `tropical_dry`, `tropical_wet`. |
| `compost_ch4` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 4 | Methane a tonne processed (composting's by default; anaerobic digestion's is about 0.8, Table 4.1). (kg/t) |
| `compost_n2o` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.24 | Nitrous oxide a tonne processed (composting's by default; digestion's is negligible). (kg/t) |
| `coverage` | see the app | The share of households served by each service at the start, `service = share` separated by commas (unnamed: 0), where `coverage` isn't connected. |
| `coverage_dates` |  | Changes to services by date, held until the next: `service: year = share, …; service: …` (food: 2028 = 1 brings food into the organics bin from 2028). |
| `delay` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Time from landfilling to decomposition starting. (years) |
| `deposit` |  | The share of each material returned through a deposit scheme by date (linear between dates): `material: year = share, …; …`. Empty: none. |
| `docf` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The share of degradable organic carbon that decomposes (DOCf). |
| `function` | `05 environmental protection` | What the money is for, by COFOG division (for public finance). One of `01 general public services`, `02 defence`, `03 public order and safety`, `04 economic affairs`, `05 environmental protection`, `06 housing and community amenities`, `07 health`, `08 recreation, culture and religion`, `09 education`, `10 social protection`. |
| `garden_share` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | The share of households with a garden where `gardens` isn't connected. |
| `generation_index` | `1` | Household waste a person by date relative to the system's (linear between dates; waste avoidance, lighter packaging). |
| `gwp` | `ar5` | The assessment report whose warming potentials `emissions` uses. One of `ar4`, `ar5`, `ar6`. |
| `history` |  | Waste landfilled a year before the run, by date (linear between dates, from the first): `year = t, …`, its mix the start's (other waste's carbon if nothing is landfilled at the start). Empty: none. |
| `households` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000 | Households per zone where `households` isn't connected. (households) |
| `income_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.4 | Waste a person's elasticity to income where `income` is connected. |
| `inside` | on | The landfills and facilities are inside the boundary (GPC scope 1; off: scope 3). |
| `jobs` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Jobs per zone where `jobs` isn't connected (0: no commercial and industrial waste). (jobs) |
| `levy` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The landfill levy a tonne, where `levy` isn't connected. |
| `levy_reference` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The levy at which `ci_recovery` holds. |
| `levy_response` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.001 | The rise in that share per unit of currency a tonne of levy above the reference. (per unit) |
| `mcf` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | The methane correction factor (1: managed anaerobic landfills). |
| `methane_fraction` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Methane's share of landfill gas (F). |
| `other_doc` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.04 | Degradable organic carbon in other waste landfilled. |
| `other_landfill` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Other waste landfilled a year where `other_landfill` isn't connected. (t/year) |
| `oxidation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.1 | The share of methane oxidised in the cover (OX). |
| `people` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 2500 | People per zone where `people` isn't connected. (people) |
| `processing_capacity` |  | Composting and digestion's capacity by date, t a year. Empty: unlimited. |
| `recovery_capacity` |  | Material recovery facilities' capacity by date, t a year, held until the next date. Empty: unlimited. |
| `reference_income` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The income at which the system's rates hold (0: the households' mean at the start). |
| `system` |  | The household waste system: a .ron file (waste/municipal.ron's form) of materials, bins and services. Empty: the built-in neutral one. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `volume_per_tonne` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.25 | Landfill space a tonne of waste takes, with its cover. (m³/t) |
| `wte_capacity` |  | Energy from waste's capacity by date, t a year. Empty: unlimited. |
| `wte_share` | `0` | The share of waste that would be landfilled burnt for energy instead, by date (linear). |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
