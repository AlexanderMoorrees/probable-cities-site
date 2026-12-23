---
title: "Sample projects"
description: "The sample projects that come with every package and run without downloading any data."
sidebar: {"order":3}
editUrl: false
---

Every package has these 24 projects in its `examples` folder. They need no downloads. Open one with **File → Open**, or run it from the command line with `pc run`.

Most run on the same generated city of about 50,000 people. It is made up, following the statistics of real places, so the results show how the platform behaves. They aren't findings about a real city.

## Synthetic city

`synthetic_city.ron`

**Start here.** Housing, people, prices, accessibility, affordability, heat and land use in feedback on a generated city of about 50,000 people (three districts after Greater Melbourne LGAs, generated from their profiles when the graph is prepared), run as two simulations, without and with upzoning from year 5; uncertain parameters, indicators, recorded maps for the distribution views, views of the roads, buildings and the extra dwellings; the city's scorecard against the LGAs (`pc score synthetic_city.ron`); two experiments: Morris screening of the upzoned city's uncertain parameters, and scenario discovery of when rental stress stays above 52% (`pc experiment synthetic_city.ron --name Screening`, or the app's **Experiments** tab). Generating the city takes about 5 s; 100 replications of each simulation about 8 s on two cores.

## Synthetic slice

`synthetic_slice.ron`

A building-by-building model of the generated city's inner suburb, over eight years: buildings and their material stocks, households, people and firms as agents, projects, the materials ledger and traffic.

## Synthetic city of melbourne

`synthetic_city_of_melbourne.ron`

The configuration used for the City of Melbourne's projection, run on the generated city. The inner district stands in for the City, and the whole generated city for the metropolitan area. Net migration is scaled to the district by its residents.

## Synthetic reuse

`synthetic_reuse.ron`

The reuse of timber from demolished buildings, in the generated city's inner suburb: deconstruction or demolition as contractors' choice, the reuse chain through yards and a hub that a policy opens, with losses by stage and cause; experiments that find the stage holding reuse back as things are, with a grant, with deconstruction required and with a hub, and scenario discovery of where reuse stalls. The yards are moved with the suburb (`facilities/kensington_timber_synthetic.geojson`).

## Synthetic market

`synthetic_market.ron`

The housing market on generated data. Seven series that would otherwise be observed (the RBA's mortgage rate, the ABS's CPI, adults, unemployment, wages, net overseas migration and completions) are generated paths, each an AR(1) of its level or growth around an uncertain long run, driving Credit (with APRA's debt-to-income limit from 2026) and the regional market with Melbourne's calibrated coefficients as joint draws; the market's indexes drive the generated City's prices, and housing stress measures the 30/40 rule before and after Rent Assistance. Generating the city takes about 3 s, 400 replications about a second. By 2041 (medians, 5–95%): the price index 2.6 (1.6–4.2), the rent index 2.7 (1.7–3.9), lower-income renters in stress 76% (43–94%), 59% (25–85%) after Rent Assistance, and 17 years to save a deposit (10–27).

## Synthetic services

`synthetic_services.ron`

Who is far from a school, a GP or a supermarket? The generated city of `synthetic_city.ron` with its facilities placed by [`city/facilities`](../../nodes/city-facilities/) at the profiles' densities, or the node's where profiles have none, and each service reached on foot by [`access/facilities`](../../nodes/access-facilities/): schools by children aged 5 to 14 (nearest, places limited), GPs and supermarkets by everyone. One run: about 12% of school-age children and 29% of people are more than 20 minutes' walk from their service, the mean walk 9 to 12 minutes.

## Synthetic economy

`synthetic_economy.ron`

How do an export shock to one industry and a construction boom move a region's jobs by sector and place? The generated city of `synthetic_city.ron`, its jobs by industry moved to ISIC sections ([`transform/concord`](../../nodes/transform-concord/)), its economy regionalised from the invented national table (`io_tables/sample.ron`) by Flegg's location quotient ([`economy/input_output`](../../nodes/economy-input-output/)), and its jobs by sector, back in ANZSIC divisions, driving where jobs go ([`employment/location_choice`](../../nodes/employment-location-choice/)). Manufacturing loses 30% of its exports from 2028 and investment in construction rises 20% from 2031: about 345 of 20,300 jobs lost (1.7%), then 200 gained; jobs and the wages they pay mapped by block each year.

## Synthetic labour

`synthetic_labour.ron`

When a region's jobs grow faster than its housing, where does the adjustment go: unemployment, participation, migration or rents? The generated city's economy with exports growing 3% a year, its people by SA1 and age ([`population/zonal_cohort`](../../nodes/population-zonal-cohort/)) in the dwellings they have, the labour market ([`labour/market`](../../nodes/labour-market/)), migration answering job prospects, wages and rents ([`migration/regional`](../../nodes/migration-regional/)), the housing market setting rents and building nothing ([`market/regional`](../../nodes/market-regional/)), nobody moving in beyond the dwellings, and unemployment by SA1 ([`labour/zones`](../../nodes/labour-zones/)). From the first year to the fifteenth: jobs +36%, people unchanged, unemployment 4.4% → 1.0%, participation 60.7% → 62.8%, real rents +17%.

## Synthetic commercial

`synthetic_commercial.ron`

As office work grows, where does new office space go, what happens to rents, how much more productive does denser work make the city, and how do shops fare as residents spend more? The generated city's jobs by block and industry growing at their own rates ([`employment/location_choice`](../../nodes/employment-location-choice/)), pushed away from dear offices; its offices by block from the buildings' floor area ([`commercial/space`](../../nodes/commercial-space/)), building at a q of 1.5 at the start; productivity from effective density ([`productivity/agglomeration`](../../nodes/productivity-agglomeration/)); and residents' retail spending, growing 1.5% a year, shared between SA1s' shops by a Huff model ([`retail/catchments`](../../nodes/retail-catchments/)), with the shops' own market. Over fifteen years: jobs +25%, office space +52.5%, office vacancy 8% → 5.7% at its lowest → 8.8%, office rents +10%, professionals' productivity +0.95%, shop rents +58% (their market starts at rest).

## Synthetic education

`synthetic_education.ron`

Will the schools near a growth area have room for the children its new estates bring, and when? The generated city's SA1s' children by age become students by level ([`education/enrolment`](../../nodes/education-enrolment/), Victoria's levels and government shares), and estates in the growth district, 444 dwellings a year from 2027 to 2036, add students by England's pupil yields by years since completion; students go to their designated government school or choose a non-government one ([`education/schools`](../../nodes/education-schools/)); six candidate sites in the growth district (four primary, two secondary) open where a catchment stays short ([`planning/facilities`](../../nodes/planning-facilities/), three years after a year short); early learning places per child by the catchment measure ([`access/facilities`](../../nodes/access-facilities/)). Primary students +35% by 2037 and the primary shortfall about 1,000 by 2033, falling to about 400 by 2041 as four primary schools open (2030, 2034, 2035, 2038); the secondary shortfall rises from 2033 as the estates' children grow up, to about 780 by 2040, when a secondary school committed in 2038 opens and cuts it to about 230; early learning places per 100 children fall from 50 to 38.

## Synthetic health

`synthetic_health.ron`

What do a hotter climate and a shift to walking and cycling mean for deaths attributable to heat and inactivity, by area, and what does an ageing population need of GPs, hospitals and aged care? The generated city's people age and die ([`population/zonal_cohort`](../../nodes/population-zonal-cohort/)); generated weather in a temperate southern climate warms 1.5 °C by 2050 ([`input/weather`](../../nodes/input-weather/)), each SA1's days warmer by its surface heat × 0.3; walking and cycling rise by half and threefold over ten years; [`health/impacts`](../../nodes/health-impacts/) counts deaths attributable to heat and cold (Gasparrini et al.'s Australian curve on twenty years of the climate before the start) and prevented by walking and cycling (WHO HEAT), feeding mortality back to the population; [`health/services`](../../nodes/health-services/) turns ages into GP visits, beds and aged care places; GPs by the catchment measure, four candidate clinics in the growth district. Cold about 6.3% of deaths and heat 0.7% over the first ten years, about 4.7% and 1.3% by 2046–2050; walking and cycling prevent 7.8 deaths a year at first and 16 by 2050; people aged 75 and over double while the population grows 30%: GPs needed +45%, beds +62%, aged care places +93%; the four clinics open by 2033; hospital occupancy from 0.8 to 1.3 with no new hospital.

## Synthetic energy

`synthetic_energy.ron`

How far do electrification, rooftop solar and the grid's build-out take a city's energy emissions by 2050, and what happens to evening peaks? The generated city's dwellings grow (most in the growth district) and new homes are all-electric from 2027; heaters, water heaters and cooktops are replaced with electric ones as they wear out ([`energy/buildings`](../../nodes/energy-buildings/)), on generated weather warming 1.5 °C by 2050; rooftop solar spreads as it pays, batteries on more new systems ([`energy/rooftop_solar`](../../nodes/energy-rooftop-solar/)); electric vehicles take most sales by 2035, more charging in daylight ([`fleet/vehicles`](../../nodes/fleet-vehicles/)); coal closes by 2032 while wind, solar and storage are built ([`energy/grid`](../../nodes/energy-grid/), each month's typical day), its intensity reaching buildings and vehicles a step later. Buildings' gas −79% by 2049, homes heated electrically 31% → 82%; rooftop capacity ×5; vehicles that plug in 3% → 81%; the grid's intensity 0.48 → 0.08 t/MWh by 2041, rising to 0.12 as demand outgrows the build-out; energy emissions −74%; the yearly peak 34 → 58 MW while the midday minimum falls.

## Synthetic water

`synthetic_water.ron`

Under growth and a drier climate, when do a city's storages reach restriction levels, and how long do demand measures and new supply put that off? Homes' use indoors and by the weather outdoors ([`water/demand`](../../nodes/water-demand/)), storages on generated inflows a quarter lower by 2050 with restriction stages ([`water/supply`](../../nodes/water-supply/)), sewage and recycling ([`water/wastewater`](../../nodes/water-wastewater/)). Its experiment adds demand measures and new supply, apart and together, over the same twenty inflow sequences.

## Synthetic waste

`synthetic_waste.ron`

How do organics collection and growth change landfill life and waste emissions, and which areas are far from a supermarket? Households' waste by material and service, a landfill with its history's methane ([`waste/municipal`](../../nodes/waste-municipal/)), food demand and waste, and distances to supermarkets ([`food/system`](../../nodes/food-system/)). Its experiment brings food and garden organics to every household under low and high migration.

## Synthetic air

`synthetic_air.ron`

How do electrification, a low emission zone and congestion pricing change emissions, NO₂ and noise exposure, and who gains? The city's inventory from twelve accounts ([`emissions/inventory`](../../nodes/emissions-inventory/)), traffic's NOx and PM₂.₅ ([`air/road_emissions`](../../nodes/air-road-emissions/), [`air/intake_fraction`](../../nodes/air-intake-fraction/)), road noise at the mesh blocks ([`noise/road`](../../nodes/noise-road/)) and the deaths attributable ([`health/impacts`](../../nodes/health-impacts/)). Its experiment varies the three levers.

## Synthetic greening

`synthetic_greening.ron`

How much habitat and connectivity does each pattern of growth cost, and how much canopy keeps a suburb cool? Land cover following development ([`land_cover/change`](../../nodes/land-cover-change/)), habitat by InVEST's method and its connectivity ([`habitat/quality`](../../nodes/habitat-quality/), [`habitat/connectivity`](../../nodes/habitat-connectivity/)), and canopy planted to a target ([`vegetation/canopy`](../../nodes/vegetation-canopy/)). Its experiment sets compact against spreading growth, with and without 30% canopy by 2050.

## Synthetic hazards

`synthetic_hazards.ron`

How much flood damage does growth on flood-prone land add, and how much do overlays, drainage and retreat avoid as the climate changes? River floods by return period ([`hazard/flood_maps`](../../nodes/hazard-flood-maps/)), storms ponding on the terrain ([`hazard/flood_rainfall`](../../nodes/hazard-flood-rainfall/)) and dwellings' damage ([`hazard/damage`](../../nodes/hazard-damage/)). Its experiment compares overlays, drains and today's rain with 20% heavier.

## Synthetic finance

`synthetic_finance.ron`

What do greenfield and infill growth of the same size cost councils in services, infrastructure and renewal, against what they raise? Assets by class and condition ([`infrastructure/assets`](../../nodes/infrastructure-assets/)) and a budget a zone ([`finance/local_government`](../../nodes/finance-local-government/)). Its experiment sets greenfield's share against how rates move and how renewal is funded.

## Synthetic integrated

`synthetic_integrated.ron`

**The integrated city.** Every subsystem on one spine, 2026 to 2051: the economy, labour and migration drive its people and jobs; schools, health, energy, vehicles, water, waste, air, noise, land cover, habitat, floods and councils' budgets read them and each other, and heat, air and floods feed back. 100 replications take about five minutes on two cores.

## Redevelopment

`redevelopment.ron`

Lots and buildings that change during the run: a generated town of 400 lots redeveloped for 20 years, buildings demolished and rebuilt taller and large lots split, under a three-storey limit and upzoned to six (paired). Maps by zone of dwellings, buildings and the chance of redevelopment; buildings drawn in 3D by storeys; each replication's lineage of lots and buildings.

## CA growth

`ca_growth.ron`

The smallest chain: logistic population growth drives a land-use cellular automaton on a generated grid, with uncertain growth and demand.

## CA 1m

`ca_1m.ron`

The same on a million cells.

## Zoning CA

`zoning_ca.ron`

Zoning from a parcel file decides where the land-use model may build.

## Zoning import

`zoning_import.ron`

Reading a parcel file: categories recoded, units converted, summaries.
