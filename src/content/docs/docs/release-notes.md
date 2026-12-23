---
title: "Release notes"
description: "What each release of Probable Cities brought."
editUrl: false
---

## 0.4.0

Version 0.4 rounds out the model suite. 0.4 adds twelve domains across economic, social, utility, environmental and public finance systems, each with a question, a sample that needs no downloads and, where there is data, a check against what happened in Melbourne or Victoria. Then it joins them: one city in which a policy's effects can be followed from jobs to budgets. Graphs saved by 0.1, 0.2 and 0.3 open and run.

### The integrated city
- `synthetic_integrated.ron`: every subsystem joined on a generated city, 2026 to 2051, with energy, water, waste, emissions and money balanced every year. Four groups of levers (compact growth, electrification, greening and protection, traffic and council measures) are compared across domains, with the conditions under which each works.

### The economy and work
- **The regional economy** ([`economy/input_output`](../nodes/economy-input-output/)): sectors' output, jobs, wages and trade from an input–output table, regionalised by Flegg's location quotient, with shocks and multipliers; an export-base variant and trade by gravity.
- **Labour market and migration** ([`labour/market`](../nodes/labour-market/), [`labour/zones`](../nodes/labour-zones/), [`migration/regional`](../nodes/migration-regional/)): unemployment, vacancies, participation and wages; migration answering jobs, wages and housing costs.
- **Firms, commercial space and shops** ([`productivity/agglomeration`](../nodes/productivity-agglomeration/), [`commercial/space`](../nodes/commercial-space/), [`retail/catchments`](../nodes/retail-catchments/)).

### Services and health
- **Schools and early learning** ([`education/enrolment`](../nodes/education-enrolment/), [`education/schools`](../nodes/education-schools/)): students from children or from new homes' pupil yields, placed by catchment, nearness or choice.
- **Health** ([`health/services`](../nodes/health-services/), [`health/impacts`](../nodes/health-impacts/)): visits, beds and aged care by age; deaths attributable to heat, cold, air pollution and noise, or prevented by walking and cycling.

### Utilities
- **Energy** ([`energy/buildings`](../nodes/energy-buildings/), [`energy/rooftop_solar`](../nodes/energy-rooftop-solar/), [`fleet/vehicles`](../nodes/fleet-vehicles/), [`energy/grid`](../nodes/energy-grid/)): demand by end use, electrification, solar and batteries, vehicles by fuel and age, and the grid dispatched on typical days.
- **Water** ([`water/demand`](../nodes/water-demand/), [`water/supply`](../nodes/water-supply/), [`water/wastewater`](../nodes/water-wastewater/)): use by the weather, price and restrictions; storages, desalination and recycling.
- **Waste and food** ([`waste/municipal`](../nodes/waste-municipal/), [`food/system`](../nodes/food-system/)): bins, services and recovery, landfill space and methane; food demand, waste, local production and access to supermarkets.

### Environment and hazards
- **Emissions, air and noise** ([`emissions/inventory`](../nodes/emissions-inventory/), [`air/road_emissions`](../nodes/air-road-emissions/), [`air/intake_fraction`](../nodes/air-intake-fraction/), [`air/land_use_regression`](../nodes/air-land-use-regression/), [`noise/road`](../nodes/noise-road/)): the city's inventory by the GPC, NO₂ and PM₂.₅, road noise and who is exposed.
- **Land cover, habitat and trees** ([`land_cover/change`](../nodes/land-cover-change/), [`habitat/quality`](../nodes/habitat-quality/), [`habitat/connectivity`](../nodes/habitat-connectivity/), [`vegetation/canopy`](../nodes/vegetation-canopy/)): habitat quality reproduces InVEST's own output.
- **Floods** ([`hazard/flood_rainfall`](../nodes/hazard-flood-rainfall/), [`hazard/flood_maps`](../nodes/hazard-flood-maps/), [`hazard/damage`](../nodes/hazard-damage/)): rain, rivers and the coast with sea-level rise; expected annual damage, overlays, raised floors and retreat.

### Public finance
- **Councils' budgets and assets** ([`finance/local_government`](../nodes/finance-local-government/), [`infrastructure/assets`](../nodes/infrastructure-assets/)): rates under a cap or balancing, contributions, borrowing; infrastructure by condition, with renewal and its backlog.
- Tax and transfer rules are data (`rules/au.ron`), results unchanged.

### Shared pieces
- **Region presets**: a graph names the place its defaults belong to, or none; `pc defaults <graph>` and the inspector say where defaults come from, and which of the older models' have no source declared yet.
- Classifications and concordances, facilities and catchments, profiles over the day and year, exposure and damage functions, emissions and public money accounts, and observed or generated weather.
- The generated city gains schools, clinics, shops, depots, land cover and weather, and writes any region's column names from a schema file.

### The app and command line
- **File > Package…** (and `pc package`) copies a graph with every file it reads into one folder, to share or move.
- The map's lists, styles and view are saved with the graph.

### Other changes
- Node documentation gives examples from more than one country.
- Feedback loops start from what an input means unwired, so a joined graph doesn't begin with a step of zeros.

### Compatibility and limits
- Graphs from 0.3.0 open and give the same results, but for graphs that use redevelopment at building scale ([`development/building`](../nodes/development-building/)) on its default costs. Those defaults are now worked out from Victoria's building permits. A graph that sets its own `costs`, `demolition_cost` and `rate` keeps its results. Graphs saved before 0.4 are on the preset their defaults came from (`au_vic`).
- Magnitudes that belong to a place are Victoria's or Australia's by default and say so: a graph for elsewhere is told which to replace. Many of the built-in archetypes and costs are illustrative; each says where it comes from.
- Health results are burdens attributable to exposures, not forecasts for people; education stops at places and access; public finance reports budgets without judging them.
- Packages are unsigned, so Windows SmartScreen warns on first run.
