---
title: "Electricity grid"
description: "A region's electricity dispatched on each step's typical day: demand from buildings, vehicles' charging and other loads with network losses, less rooftop output and home batteries; a fleet of…"
editUrl: false
---

`energy/grid`

A region's electricity dispatched on each step's typical day: demand from buildings, vehicles' charging and other loads with network losses, less rooftop output and home batteries; a fleet of generation by technology (capacities by date, and units from a table) meeting it hour by hour: wind and solar, hydro's water where the residual load is highest, storage shifting energy from the lowest residual load to the highest, thermal units in merit order above their minimum loads, imports and exports at an outside price; surpluses exported, then curtailed. The price is the marginal unit's cost; average and marginal emissions intensity, unserved energy and curtailment. Energy goes through the ledger every step. Run it monthly for the seasons.

## How it works

One region's electricity on each step's typical day. Demand by hour: `buildings`, `charging`, `other` and `other_mw` (by the industrial shape), with `network_losses`, less `rooftop` output and `behind_meter` batteries; where those exceed customers' demand the difference flows back into the grid, taken like wind and solar (exported, stored or curtailed). Supply: capacity by technology and date (`capacity`) and units from a table (`units`: technology, capacity, opened, closed, marginal cost, emissions), technologies' costs, emissions, availability and minimum loads from `technologies` (`energy/generation.ron`'s form) changed by `overrides`. Wind at monthly capacity factors (`wind_factors`), solar by PVWatts with tracking (`tracking_gain`, from `irradiance`; the plants' losses, DC/AC ratio and cells' rise in the technologies), hydro's monthly water (`hydro_factors`) into the highest residual hours, storage (its `hours` and `efficiency`) shifting energy from the lowest residual hours to the highest while the merit order's marginal cost it displaces pays for its losses, never discharging into a surplus, thermal units in merit order above their minimum loads, imports at `external_price` where cheaper (up to `import_capacity`), exports where it pays (`export_capacity`); surpluses exported, then curtailed (wind, solar and the rooftop surplus), then must-run turned down. A step longer than a month takes its months' factors and sun. `overrides` change only what a technology's kind uses. Outputs: generation and capacity by technology, demand, imports and exports, curtailment, unserved energy (priced at `voll`), storage losses, emissions (GPC I.4.4, energy generation supplied to the grid, scope 1), average intensity (exports taking their share, imports at `external_intensity`), marginal intensity and price (demand-weighted), the renewable share, the typical day's demand and price by hour, its peak and minimum. Energy goes through the ledger every step (`generated`, `interconnectors`, `grid`, `stored`, `consumed`, `lost`); `grid` and `stored` are empty after every step, and a step that didn't balance is refused.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `buildings` | \[f64; 24\] on global | Buildings' electricity by hour of the step's typical day, MW (energy/buildings' `hourly`). |
| `charging` | \[f64; 24\] on global | Vehicles' charging by hour, MW (fleet/vehicles' `hourly_charging`). |
| `other` | \[f64; 24\] on global | Other demand by hour, MW (input/profiles' `hourly`). |
| `rooftop` | \[f64; 24\] on global | Rooftop solar's output by hour, MW (energy/rooftop\_solar's `hourly_output`). |
| `behind_meter` | \[f64; 24\] on global | Home batteries' flow to their homes by hour, MW (energy/rooftop\_solar's `hourly_battery`). |
| `irradiance` | f64 on global | Mean daily global horizontal irradiance over the step, kWh/m² (input/weather's), for utility solar. Unconnected: the top of the atmosphere's × `clearness`. |
| `temperature` | f64 on global | Mean daily temperature over the step, °C. Unconnected: `temperature`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `generation` | \[f64; 10\] on global | Generation in the step by technology (the technologies' order: coal, gas, gas\_peaking, oil, nuclear, bioenergy, hydro, wind, solar, storage for the built-in ones), MWh sent out. |
| `capacity` | \[f64; 10\] on global | Capacity by technology, MW. |
| `generation_total` | f64 on global | Generation in the step, MWh. |
| `demand` | f64 on global | Demand on the grid in the step (operational, with network losses, served or not), MWh. |
| `underlying` | f64 on global | Customers' demand in the step before rooftop output and home batteries, MWh. |
| `rooftop_total` | f64 on global | Rooftop output in the step, MWh. |
| `imports` | f64 on global | Imports in the step, MWh. |
| `exports` | f64 on global | Exports in the step, MWh. |
| `curtailed` | f64 on global | Wind and solar curtailed in the step, MWh. |
| `unserved` | f64 on global | Demand unserved in the step, MWh. |
| `storage_losses` | f64 on global | Storage's round-trip losses in the step, MWh. |
| `emissions_t` | f64 on global | Generation's emissions in the step, t CO₂-e. |
| `intensity` | f64 on global | The emissions of the electricity used in the region, t CO₂-e per MWh (generation's, exports taking their share, imports at `external_intensity`). |
| `marginal_intensity` | f64 on global | The marginal unit's emissions, demand-weighted, t CO₂-e per MWh. |
| `price` | f64 on global | The marginal unit's cost, demand-weighted, per MWh. |
| `renewable_share` | f64 on global | Renewable generation (hydro, wind, solar, bioenergy and rooftop) over customers' demand with losses. |
| `peak` | f64 on global | The typical day's highest demand on the grid, MW. |
| `minimum` | f64 on global | The typical day's lowest demand on the grid, MW. |
| `hourly_demand` | \[f64; 24\] on global | The typical day's demand on the grid by hour, MW. |
| `hourly_price` | \[f64; 24\] on global | The typical day's price by hour. |
| `generation_year` | \[f64; 10\] on global | Generation by technology over the last year (the steps ending with this one), MWh: the year's when recorded yearly. |
| `demand_year` | f64 on global | Demand on the grid over the last year, MWh. |
| `underlying_year` | f64 on global | Customers' demand before rooftop output and home batteries over the last year, MWh. |
| `rooftop_year` | f64 on global | Rooftop output over the last year, MWh. |
| `imports_year` | f64 on global | Imports over the last year, MWh. |
| `exports_year` | f64 on global | Exports over the last year, MWh. |
| `curtailed_year` | f64 on global | Wind and solar curtailed over the last year, MWh. |
| `unserved_year` | f64 on global | Demand unserved over the last year, MWh. |
| `emissions_year` | f64 on global | Generation's emissions over the last year, t CO₂-e. |
| `intensity_year` | f64 on global | The electricity used's emissions over the last year, t CO₂-e per MWh. |
| `price_year` | f64 on global | The price over the last year, demand-weighted, per MWh. |
| `peak_year` | f64 on global | The highest typical day's peak over the last year, MW. |
| `minimum_year` | f64 on global | The lowest typical day's minimum over the last year, MW. |
| `emissions_i_4_4_s1` | \[f64; 8\] on global | Emissions, GPC I.4.4, scope 1: electricity generated in the region and supplied to the grid (tonnes of each gas, less what has gone to the atmosphere). |
| `atmosphere` | \[f64; 8\] on global | Emissions to the atmosphere, tonnes of each gas. |
| `generated` | f64 on global | Electricity generated in the region (less what has gone into the grid), MWh. |
| `interconnectors` | f64 on global | Electricity across the region's edge: exports less imports, MWh. |
| `grid` | f64 on global | Electricity in the grid: what came in not yet gone out, nil at the end of every step that balanced, MWh. |
| `stored` | f64 on global | Electricity in storage, MWh. |
| `consumed` | f64 on global | Electricity delivered to customers, MWh. |
| `lost` | f64 on global | Electricity lost in the networks and storage, MWh. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `capacity` | see the app | Capacity by technology and date, MW: `coal: 2025 = 4000, 2030 = 2000, 2036 = 0; wind: 2025 = 3000, 2035 = 9000` (linear between, held beyond), added to the units'. |
| `clearness` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | The clearness index where `irradiance` isn't connected. |
| `export_capacity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Interconnectors' capacity to export. (MW) |
| `external_intensity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.48 | Imports' emissions. (t/MWh) |
| `external_price` | `80` | The price outside by date, per MWh: imports when it is below the region's, exports when above. |
| `hydro_factors` |  | Hydro's water by month as a capacity factor (12 numbers), or one. Empty: the technology's. |
| `import_capacity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Interconnectors' capacity to import. (MW) |
| `latitude` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 40 | Latitude, for solar. (°) |
| `network_losses` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.05 | Transmission and distribution losses, a share of customers' demand. |
| `other_mw` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Other demand (industry, street lighting…) on average, by the industrial shape, added to `other`. (MW) |
| `overrides` |  | Technologies' values changed: 'coal: marginal\_cost = 35, emissions = 1.2, availability = 0.85, min\_load = 0.4; wind: factor = 0.4; storage: hours = 4'. |
| `technologies` |  | Technologies: a .ron file (energy/generation.ron's form). Empty: the built-in neutral ones. |
| `temperature` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15 | Mean daily temperature where `temperature` isn't connected. (°C) |
| `time_step` | 1 month | How much simulated time one step of this model covers. |
| `tracking_gain` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.2 | Utility solar's irradiance over fixed panels' at the latitude's tilt (single-axis tracking). |
| `units` |  | Units: a CSV table of technology, capacity (MW) and optionally opened and closed (decimal years), marginal\_cost and emissions (thermal units). Empty: none. |
| `voll` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 10000 | The price when demand goes unserved (value of lost load). (/MWh) |
| `wind_factors` |  | Wind's capacity factors by month, January first (12 numbers), or one for all. Empty: the technology's. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
