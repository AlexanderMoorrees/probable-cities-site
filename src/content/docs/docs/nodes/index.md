---
title: "Node reference"
description: "Every node type in Probable Cities 0.4.0: what it does, its ports and its parameters."
editUrl: false
---

Probable Cities 0.4.0 has 167 node types: 90 models, and the nodes that feed, connect, steer and record them. Each page lists the node's ports and parameters as the app has them.

A default value is a starting point, not a calibration. Many defaults describe Victoria or Australia, and the inspector says where each one comes from. See [Region presets](../guide/region-presets/).

## Land use and development

| Node | |
|---|---|
| [Building envelopes](buildings-envelopes/) | What each parcel may hold: floors, site coverage and floor space, and its use, from its planning zone (rules by zone code), heritage overlay and height limit, plus floors a policy adds (connect a policy control to `extra_floors` for upzoning). |
| [Building lifecycle](buildings-lifecycle/) | Buildings age and wear: their condition falls with the years since they were built or last refitted, and owners ask for refits (the likelier the worse the condition) or, rarely and for older buildings, a replacement like for like, which construction projects carry out. |
| [Construction capacity](construction-capacity/) | How stretched the region's builders are: the work the dwellings under construction ask for against capacity (from construction employment, or adjusting to the workload). |
| [Construction projects](construction-projects/) | Building projects as staged work: approval by assessors, demolition by crews, construction or a refit by builders, each taking a drawn time and waiting when all are busy. |
| [Development (buildings)](development-building/) | Redevelopment at building scale: on each parcel not already under way, a new building filling its envelope is worth building when its sale value covers construction (by type and height), the developer's margin, demolition and buying what stands there. |
| [Development (parcel feasibility)](development-parcel-logit/) | Redevelops parcels into housing. |
| [Development (zones)](development-zonal-supply/) | Builds the region's new dwellings each year, split between infill (zoned capacity in existing areas) and greenfield (land a land-use model has made urban), placed where prices are high relative to building costs and there is room. |
| [Development pipeline](development-pipeline/) | New dwellings by zone and type (low, medium and high density) through planning applications and decisions, appeals, permits that proceed or lapse, presales and finance, building approval, commencement and construction, in quarters. |
| [Facility planning](planning-facilities/) | Opens facilities where those in service stay short: when they are full on average, or the demand no facility within reach takes reaches a share of a new one's capacity, for long enough, it commits the candidate site with the most unmet demand near it (times its site score), which opens after a lead time, at a capital cost. |
| [Greenfield development](land-greenfield/) | Lays out released precincts as streets and lots, and builds houses on the lots, through the streets, lots and buildings generators wired to it. |
| [Land use (area-based CA)](land-use-area-ca/) | Urban growth on a grid of any cell size or on polygons such as parcels: neighbourhood attraction decides where development goes, a demand in hectares a year decides how much. |
| [Land use (constrained CA)](land-use-constrained-ca/) | Urban growth on a grid: neighbourhood attraction decides where development goes, demand decides how much. |
| [Planning (growth areas)](planning-growth-areas/) | A strategic planner that keeps a target number of years of greenfield land supply: when supply runs short it designates contiguous precincts on vacant, unprotected land, preferring land next to the urban edge and existing growth areas and with good access to jobs, and releases their lots after a lead time for preparing the plan. |
| [Redevelopment (lots and buildings)](development-redevelop/) | Redevelops lots one at a time. |
| [Residual land values](land-residual-value/) | What developers can pay for land for each type of dwelling (the value of a new dwelling less GST, construction, charges, finance over the pipeline's duration and the developer's margin), the share of sites where that beats what the land is worth now, and the gap between house prices and the marginal cost of supply (Kendall and Tulip). |

## Housing

| Node | |
|---|---|
| [Affordability (housing stress)](affordability-housing-stress/) | Housing costs against incomes by zone: rent-to-income and rental stress as the rent-to-income variant, the 30/40 rule (renters in the bottom 40% of the region's incomes paying over 30%), mortgage stress for buyers of the median dwelling, and years to save a deposit. |
| [Affordability (rent to income)](affordability-rent-to-income/) | Rent and mortgage repayments against household incomes by zone: the rent-to-income ratio, the share of renters in rental stress (paying over 30% of income), price-to-income and mortgage-to-income. |
| [Homelessness](housing-homelessness/) | People without a home in the region: entries rising as affordable lettings grow scarce (and with low-income renters' number), exits to social housing (its lettings to homeless households), to private rentals (easier with more affordable lettings and more services) and otherwise. |
| [Housing market (regional)](market-regional/) | A region's housing prices, rents, rental vacancy and construction responding to interest rates, incomes, population and supply, with feedback between them (after the RBA's model of the Australian housing market, Saunders and Tulip 2019). |
| [Housing submarkets](market-submarkets/) | Rents and prices by dwelling type (and bedrooms) × ring, linked by substitution: renting households in five income quintiles choose among the segments by a nested logit (rings its nests) on rent and condition, rents move with each segment's vacancy, and, with the region's rent index connected, the region sets their level and the segments their relatives. |
| [Investors' returns (Australian tax)](investors-au-returns/) | Investors' after-tax returns under Australia's tax rules on a dwelling bought now, established or new, under the rules for its purchase date (negative gearing, the capital gains discount or indexation with a minimum rate), with land tax, duty and income tax from dated schedules; the investors' share of purchases from the return against a required return; holdings by the rules they were bought under; and, for the market's user cost, how the tax settings have moved investors' break-even yield since the start. |
| [Prices (hedonic)](prices-hedonic/) | Dwelling prices and weekly rents by zone: a regional index driven by a trend and the housing pressure, times each zone's change in accessibility, heat and crowding since the start. |
| [Residential sorting (Schelling)](sorting-schelling/) | Households by income group move each year into the zones' free places, preferring zones where their own group is well represented (and avoiding being a small minority), rents are affordable for them and accessibility is high. |
| [Short stays and vacant dwellings](tenure-short-stay/) | Dwellings off the long-term rental market: let as short stays, as their revenue after the short stay levy compares with long-term rent, and held vacant, as the vacant residential land tax raises the cost of leaving them empty. |
| [Social housing](housing-social/) | Public and community housing and its register: new and lost dwellings, vacancies let to transfers, priority access and the register of interest, households leaving, and applications arriving with need (renters in stress, the newly homeless) and leaving by allocation or withdrawal. |
| [Tenure (owning and renting)](tenure-choice/) | Households by zone in cells of the reference person's age × the region's income quintile × tenure: they age, renters buy as what they can borrow, the deposit and the cost of owning allow, owners pay off and sell, and each age band follows the households the population forms. |

## People and politics

| Node | |
|---|---|
| [Demographics (cohorts)](demographics-cohort/) | A cohort-component population model by five-year age band and housing tenure: ageing, deaths, births, renters buying, and turnover that keeps an inner city young. |
| [Firms (agents)](agents-firms/) | Establishments as agents: jobs grow or shrink in proportion to size (Gibrat's law, small ones more variable), small establishments close more often, new small ones open, and some move. |
| [Governance (zoning responder)](governance-zoning-responder/) | A planning authority that reviews zoning every few years. |
| [Migration (regional)](migration-regional/) | People moving to and from the region: arrivals and departures, shares of its people a year, rise and fall with its job prospects (labour market tightness), real wages and housing costs relative to elsewhere and to the start; overseas migration a series or a constant, or answering them too. |
| [Political (elections)](political-election/) | Local elections between a pro-growth and a protective platform. |
| [Population (agents)](agents-population/) | Households and people as agents: ageing, deaths and births; adult children leaving home, partners separating and singles pairing up (matched on age and distance); households moving within the area or away, and arriving to fill empty dwellings. |
| [Population (logistic)](population-logistic/) | Total population grows logistically towards a carrying capacity, with random annual shocks. |
| [Population (zones, cohorts)](population-zonal-cohort/) | People by zone and age band (by default the Census's eleven): deaths, births and ageing each year, then movers and the region's net migrants placed where there is room in the housing, in proportion to each zone's attractiveness. |

## Economy and work

| Node | |
|---|---|
| [Commercial space](commercial-space/) | A market for one kind of commercial floor space (office, retail or industrial; one node each) by zone, quarterly, after DiPasquale and Wheaton's four quadrants. |
| [Council budgets](finance-local-government/) | Councils' budgets by row: services by the per capita multiplier or the service standard method, following people and prices; depreciation from the assets model; rates on assessments moving at a cap or by what balances the budget; fees, grants and development contributions (cash by new dwelling, assets gifted); capital from the assets model and other models' capital accounts; cash, borrowing within a limit, and the ratios auditors of councils report. |
| [Credit](finance-credit/) | Mortgage rates from the cash rate, what buyers can borrow when assessed at the rate plus a buffer, the share of buyers who can't borrow enough for the median dwelling, years to save a deposit, and whether a limit on high debt-to-income lending binds. |
| [Employment (location choice)](employment-location-choice/) | Jobs by sector and zone: each sector grows at its own rate, and new and relocating jobs choose zones by access to workers, the density of jobs already there, residents nearby and the cost of space. |
| [Labour by zone](labour-zones/) | Residents' labour force, employment and unemployment by zone each year, from the region's rates (from the labour market). |
| [Labour market](labour-market/) | A region's labour force, employment, unemployment, vacancies and wages each quarter. |
| [Productivity (agglomeration)](productivity-agglomeration/) | Productivity by zone and sector from effective density, the jobs within reach each discounted by distance: Σ jobs ÷ km^`decay`, the zone's own at two thirds of the radius of a circle of its area (Graham 2007), or an accessibility model's jobs within reach. |
| [Regional economy (export base)](economy-export-base/) | The simple variant, for places without an input–output table: sectors whose share of the region's jobs is above the nation's (a location quotient above 1) export, and their jobs beyond the nation's share are basic, driven by demand from outside; all jobs are a multiplier times the basic ones, the multiplier being the start's, and the rest (serving the region) follow. |
| [Regional economy (input–output)](economy-input-output/) | A region's output, value added, wages and jobs by sector from the demand for them (Leontief's model): output meets final demand (households, government, investment, exports outside the region) and the sectors' purchases from one another, x = (I − A)⁻¹ f. |
| [Retail catchments](retail-catchments/) | Retail spending shared between centres by a Huff model: each zone's residents spend by category, and each zone with retail floor space gets the share A^α d^−β ÷ Σ A^α d^−β (Huff 1963), with A its floor space and d the distance (a zone's own at two thirds of the radius of a circle of its area), the distance exponent by category. |
| [Trade between zones (gravity)](trade-gravity/) | Each sector's output from the zones that make it to the zones that use it, and out through gateways (ports, airports, freight terminals, the region's edges on major roads), by structural gravity. |

## Transport and access

| Node | |
|---|---|
| [Access to facilities](access-facilities/) | Demand by zone (children of school age, people needing a doctor, households, spending) allocated to facilities over the road network: to the nearest within the threshold, by Huff's shares (attraction discounted by time), or as the enhanced two-step floating catchment measure (E2SFCA). |
| [Accessibility (gravity, to other zones)](accessibility-gravity-to/) | Opportunities on another layer that each zone can reach over the road network, discounted by travel time: jobs in every SA2 of the metropolitan area from a city's SA1s, say, or in every US tract from a city's block groups. |
| [Accessibility (gravity)](accessibility-gravity/) | Opportunities each zone can reach over the road network, discounted by travel time (a gravity measure): jobs for residents, or residents for employers. |
| [Accessibility (public transport)](accessibility-transit/) | Opportunities each zone can reach by public transport, discounted by travel time and averaged over departures in a time window: walking to a stop, riding the timetable (from a GTFS timetable), changing on foot, and walking from a stop at the other end, or walking all the way where that's quicker. |
| [Infrastructure (road investment)](infrastructure-road-investment/) | Builds roads where congestion is worst for the money: links with dates follow them, and links not yet scheduled (proposed roads, `opened` 9999 or more) are candidate projects (connected candidate links form one). |
| [Infrastructure (schedule)](infrastructure-schedule/) | Opens and closes the network's links at given dates: a backcast's observed history (from an OpenStreetMap history import's `opened`), or committed projects with their opening years. |
| [Infrastructure assets](infrastructure-assets/) | A council's infrastructure by class and row: replacement cost in the IIMM's five condition grades, moving down them as a Markov chain so an asset reaches grade 5 (very poor) in its class's useful life on average; renewed from a budget (wired, or `funding` × depreciation), very poor first, then poor. |
| [Mode choice](travel-mode-choice/) | How each trip is made: driving, as a passenger, by public transport, walking or cycling, by a multinomial logit on minutes door to door, with constants calibrated so the shares by distance match the survey modes the trips carry (VISTA's). |
| [Traffic (mesoscopic)](traffic-mesoscopic/) | A day of car trips on the road network, vehicle by vehicle: each link a queue with its free-flow time, capacity and room for vehicles, so queues form and spill back. |
| [Traffic (static assignment)](traffic-static-assignment/) | Morning-peak car commuting: trips from residents to jobs (a gravity model on travel times), loaded onto the road network at user equilibrium (Algorithm B with BPR congestion, or Frank–Wolfe). |
| [Vehicle fleet](fleet-vehicles/) | A region's light vehicles by class (petrol, diesel, hybrid, plug-in hybrid, battery electric) and age: survival by a Weibull curve, sales making up the vehicles wanted, split by dated shares or by a logit on cost of ownership (calibrated to the start's shares), kilometres falling on vehicles by age, energy per km falling with vintage; petrol, diesel and charging electricity, tailpipe and charging emissions, and charging by hour of the year's typical day (at home in the evening, or a share in daylight). |

## Health and education

| Node | |
|---|---|
| [Health impacts](health-impacts/) | Deaths by zone and age band attributable to heat and cold (a temperature–mortality curve over each step's days by mean temperature; by default Gasparrini et al.'s, pooled over 13 countries), prevented by walking and cycling (WHO HEAT's relative risks by minutes a week), and attributable to any other exposure with an exposure–response function, with years of life lost. |
| [Health services](health-services/) | The health services each zone's people need: general practice visits, days in hospital and residential aged care places, from people by age band × use by age, and the full-time GPs, beds (at a target occupancy) and places they need. |
| [School enrolment](education-enrolment/) | Students by zone and level, those at government schools, and the children wanting early learning places. |
| [Schools](education-schools/) | Students by zone and level placed at schools, with their places by level. |

## Energy, water, waste and food

| Node | |
|---|---|
| [Buildings' energy](energy-buildings/) | Homes' and other buildings' energy by end use (heating, cooling, hot water, appliances and lighting, cooking) and fuel (electricity, gas, other fuels) from archetypes: homes by kind and era (the stock at the start, homes built since, homes built all-electric), useful heating and cooling per m² per degree day, hot water, cooking and appliances a year; each end use's technologies (gas heaters, heat pumps, resistive, wood) by their shares and efficiencies. |
| [Deconstruction or demolition](reuse-deconstruction/) | Each building's chance that its contractor deconstructs it, recovering its timber (or another material's kinds) for reuse, rather than demolishing it: a logit on what deconstruction gains (what a yard pays for what it recovers, and the disposal it saves) against what it costs more (labour, and the time the site waits), calibrated so buildings deconstruct at `base_share` as things are. |
| [Electricity grid](energy-grid/) | A region's electricity dispatched on each step's typical day: demand from buildings, vehicles' charging and other loads with network losses, less rooftop output and home batteries; a fleet of generation by technology (capacities by date, and units from a table) meeting it hour by hour: wind and solar, hydro's water where the residual load is highest, storage shifting energy from the lowest residual load to the highest, thermal units in merit order above their minimum loads, imports and exports at an outside price; surpluses exported, then curtailed. |
| [Food system](food-system/) | Food demand by group, food lost and wasted, local farmland's production and access to supermarkets. |
| [Municipal waste](waste-municipal/) | Household and commercial waste, its bins and where it goes, landfill space and methane. |
| [Reuse chain](reuse-chain/) | Reclaimed material from deconstruction to new work: lots of each kind and size (timber's framing, floorboards and sections) collected from sites, stored and processed at facilities, graded, listed and matched to projects within reach whose owners would use them, accepted by designers and certifiers, and installed (counting as supplied). |
| [Rooftop solar](energy-rooftop-solar/) | Rooftop solar by zone: adoption by Bass diffusion towards a market that payback sets (the dwellings able to host a system, renters at a fraction of owners' propensity, × a share falling with payback, after NREL's dGen); output by PVWatts version 5 (the step's irradiance onto the panels by Liu and Jordan's method, hour by hour by the sun's height, the cells' temperature, system losses and the inverter's curve); batteries on a share of new systems; what homes use and export on the step's typical day. |
| [Waste recovery](waste-recovery/) | For each material of demolition and construction waste, the share recycled rather than landfilled: a logit on the cost per tonne of each (the landfill's gate fee, the landfill levy and the haul, against the recycler's net fee and the haul), calibrated to recovery rates at a reference levy. |
| [Wastewater and stormwater](water-wastewater/) | Sewage, its treatment and recycling, and stormwater harvested: indoor use returned to the sewers and other customers' trade waste, with infiltration a dwelling (dry weather) and a share of the rain on the sewered area (wet weather); treatment within its capacity over the step, the rest overflowing; a share of what is treated recycled within the recycling plants' capacity, the rest discharged; stormwater as rain × each zone's runoff coefficient (the surface model's), a share harvested within the schemes' capacity. |
| [Water demand](water-demand/) | Water used by homes and others: indoor use per person by end use (showers, toilets, washing machines, taps, baths, dishwashers, leaks) scaled by fixtures' efficiency over time; outdoor use per dwelling, gardens watered against the step's deficit (reference evapotranspiration × a garden coefficient less effective rain; evapotranspiration by Hargreaves' equation from the step's temperatures, or given); restriction stages cutting outdoor and indoor use; campaigns scaling both; price by a constant elasticity; other demand per job; non-revenue water as a share of supply. |
| [Water supply](water-supply/) | A region's storages as a mass balance: inflows (observed, or generated by a lag-one autoregressive lognormal model with monthly shares and a dated runoff change), desalinated and purified recycled water in; evaporation from the storages' surface, releases (environmental entitlements, passing flows, and inflows passed on as the storages fill, since storages added together spill one by one before the whole is full), customers' draw and spills out. |

## Environment and hazards

| Node | |
|---|---|
| [Air quality (intake fraction)](air-intake-fraction/) | Annual NO₂ and PM₂.₅ by zone: a regional background plus local emissions' contribution, by Apte et al.'s intraurban intake fractions (2012: a city's people inhale a share of its ground-level emissions that rises with its linear population density and falls with dilution) with a box model by zone, so people where emissions are dense breathe more. |
| [Air quality (land-use regression)](air-land-use-regression/) | Annual NO₂ or PM₂.₅ by zone from a land-use regression (the form Hoek et al. |
| [Emissions (driving and buildings)](emissions-vkt-energy/) | Greenhouse emissions a year from driving (vehicle-kilometres × emissions per kilometre) and from homes and workplaces (electricity and gas), with a cleaner fleet and grid over time. |
| [Emissions inventory (GPC)](emissions-inventory/) | The city's greenhouse inventory in the Global Protocol for Community-Scale Greenhouse Gas Emission Inventories' (GPC's) structure, from the emissions accounts of the models wired to it: by scope, by sector and gas, with BASIC and BASIC+ totals, gases weighed by an IPCC assessment report's global warming potentials. |
| [Flood (maps)](hazard-flood-maps/) | Flood depths by return period from maps: riverine depths as given (rasters read onto the grid and stacked into a vector, one per return period), and a river's stages above its channel flooding the land they reach (height above the nearest drainage), for rivers no map covers; and the sea's: each return period's storm tide, raised by sea-level rise, floods the land the sea reaches without crossing higher ground (or all land below it, as a plain bathtub), to the tide's level. |
| [Flood (rainfall)](hazard-flood-rainfall/) | Flooding from rain on a grid: each design storm's bursts run off by TR-55's curve numbers (the cell's land cover shares weighted by their numbers for its soil's hydrologic group, its sealed share at 98); drains take their capacity from urban ground; the rest runs downhill and ponds, filling depressions and spilling from one to the next (Barnes et al.'s fill–spill–merge), what reaches the grid's edge or the sea leaving. |
| [Flood damage](hazard-damage/) | Flood damage by row: each return period's depth over the dwellings' floors, through a depth–damage function (the JRC's global functions, Huizinga et al. |
| [Habitat connectivity (PC)](habitat-connectivity/) | The probability of connectivity between habitat patches (Saura and Pascual-Hortal 2007): dispersal crosses a gap with probability exp(−κ gap), κ set by the chance at the dispersal distance, along the best path through other patches; PC = Σ a\_i a\_j p\*\_ij ÷ A\_L², the equivalent connected area EC = √(Σ a\_i a\_j p\*\_ij), and each patch's importance dPC, the percentage of PC lost without it. |
| [Habitat quality (InVEST)](habitat-quality/) | InVEST's Habitat Quality model on a grid: each threat (urban land, farmland, roads) degrades habitat within its maximum distance of its nearest source, linearly or exponentially, by its weight and each land cover class's sensitivity, less where access is restricted; quality is habitat suitability × (1 − D^2.5 ÷ (D^2.5 + k^2.5)). |
| [Land cover change](land-cover-change/) | Land cover as shares of ESA WorldCover's eleven classes, changing with development, yearly transitions and tree canopy: land made urban (a land use model's new urban hectares, or new dwellings × land per dwelling) is taken from the convertible classes in proportion to their unprotected area and becomes the composition of new urban land; transitions move shares between classes on unprotected land; where vegetation/canopy's canopy is wired, tree cover follows it. |
| [Road emissions (air pollutants)](air-road-emissions/) | Road traffic's emissions of nitrogen oxides and fine particles (PM₂.₅) by link and zone a year: vehicle-kilometres of light and heavy vehicles times emission factors per kilometre (by default the EMEP/EEA guidebook's Tier 1: exhaust, and tyre, brake and road wear). |
| [Road noise (CNOSSOS-EU)](noise-road/) | Road traffic noise: each link's sound power by CNOSSOS-EU's road source model (light, medium and heavy vehicles' rolling and propulsion noise by octave band, from flows and speeds), spread to receivers with ground and buildings' screening simplified, as Lden and Lnight; people above the reporting bands and WHO's guidelines; high annoyance, high sleep disturbance and ischaemic heart disease by Directive 2020/367's assessment methods. |
| [Surface (heat and runoff)](surface-heat-runoff/) | Sealed surfaces from urban land and housing density, the stormwater runoff they cause, and a land-surface heat proxy (sealed surfaces warm, trees and parks cool). |
| [Surface (heat from observations)](surface-heat-observed/) | As Surface (heat and runoff), but heat starts from an observed surface temperature (a summer day's satellite image, e.g. |
| [Tree canopy](vegetation-canopy/) | Tree canopy by row: established canopy grows and is lost at yearly rates, and is lost to infill (a share of a crown for each new dwelling, less where trees are protected) and to development (land\_cover/change's tree cover developed); planted trees survive establishment, then a yearly mortality, and their crowns grow towards a mature crown. |

## Series and weather

| Node | |
|---|---|
| [Profiles over the day and year](input-profiles/) | A year's amount (electricity, water, charging) spread over months, types of day and hours by a profile, so models of networks see peaks while every calendar year's total is kept: each step, the amount falling in the step, and a representative day of it by hour (the step's busiest day, or its first weekday or weekend day) with its peak. |
| [Time series](input-series/) | A dated series from a file (an RBA or ABS spreadsheet, a CSV such as FRED's or Eurostat's) as a run-wide value every step: the mean over the step, or its value at the step's end or start. |
| [Time series, as a list](input-series-list/) | Several dated series from one file (a statistics office's spreadsheet of output by industry, a CSV with a column per group) as one run-wide list, every step: each the mean over the step, or its value at the step's end or start, as 'Time series' reads one. |
| [Weather](input-weather/) | Daily weather, observed (a table of date, tmax, tmin, rain and irradiance) or generated (a Richardson-type generator: rain by a wet/dry Markov chain with gamma amounts, temperature by a seasonal cycle and a persistent anomaly, irradiance from clear skies at the latitude less cloud), summed and averaged over each step: temperatures, rain, wet days, heating and cooling degree days, hot days and irradiance. |

## Policies

| Node | |
|---|---|
| [Policy control](policy-control/) | Changes a control field (a zoning cap, a protection flag, a cost) where and when the policy applies: inside the extent, from `start` until `end`, and while an optional condition holds. |
| [Tax schedule](policy-schedule/) | A progressive schedule that changes on dates (land tax, transfer duty, income tax), applied to a value on any layer at the run's date: the tax, and the marginal and average rates. |
| [Zoning rules](policy-zoning-rules/) | Controls by zone: each parcel gets a maximum floor space ratio (floor area / site area) and whether new housing is allowed, from tables keyed by zone code. |

## Sources

| Node | |
|---|---|
| [Generated lots](generate-lots/) | A town of rectangular blocks between streets, each divided into lots in two rows, with a building on most lots and zones grouping the blocks. |
| [Grid from extent](grid-from-extent/) | A regular grid covering another layer's extent. |
| [GTFS timetable](import-gtfs/) | Reads public transport timetables (GTFS Schedule feeds) for one day: the stops, and every trip's rides from stop to stop, for routing on the timetable (transit accessibility). |
| [Import ABS TableBuilder table](import-abs-tablebuilder/) | Australian (ABS) Census tables: reads a table made in the ABS's TableBuilder and downloaded as CSV, as it comes (column variables in header rows, wafers as blocks), and puts counts from it, or shares of them, on a layer of areas: the cells meeting `values`, summed by the groups of `by`, and divided by `per`'s wider cells for a share. |
| [Import File Geodatabase](import-filegdb/) | Reads a vector file as a layer. |
| [Import GeoJSON](import-geojson/) | Reads a vector file as a layer. |
| [Import GeoPackage](import-geopackage/) | Reads a vector file as a layer. |
| [Import OpenStreetMap](import-osm/) | Reads a vector file as a layer. |
| [Import raster](import-raster/) | Reads a GeoTIFF or cloud-optimised GeoTIFF (land cover, elevation, population, surface temperature…) as a grid, with one output per band; no-data pixels are missing values. |
| [Import records](import-records/) | Reads a table (CSV or spreadsheet) whose rows are things rather than areas (survey households, people, trips) as a layer of its own, one row per table row, without locations. |
| [Import Shapefile](import-shapefile/) | Reads a vector file as a layer. |
| [Import table](import-table/) | Reads a table (CSV or spreadsheet) whose rows are areas, and puts its columns on a layer of those areas, matching a key column in the table to a key on the layer (a code, or a place name). |
| [Network from lines](network-from-lines/) | Builds a network from a line layer (e.g. |
| [Slope](terrain-slope/) | Slope of an elevation grid (a DEM through [`import/raster`](../nodes/import-raster/)), in percent: Horn's method over each cell's eight neighbours. |
| [Synthetic grid](grid-synthetic/) | Generates a grid with smooth suitability, water bodies and a few urban centres. |

## Generators

| Node | |
|---|---|
| [Activity plans](generate-activity-plans/) | Each synthetic person's day of trips, from the travel survey day of the person they were copied from (VISTA's trips), placed where they live: home is home, a workplace or school is kept for the day's later visits, and other places are drawn from the destinations suiting the trip's purpose, by size and by how near their distance is to the survey trip's. |
| [Add missing buildings](generate-missing-buildings/) | Parcels that should hold a building (their use is one of `uses`, or they have dwellings) but have no building on them get one: the parcel shrunk about its centre to the site coverage, or a point at its centre if the buildings are points. |
| [Arterial roads](city-arterials/) | A generated city's arterial roads: a grid (Melbourne's arterials are a mile apart, closer near the centre), wobbling a little, turned to a bearing; radial roads along the corridors, and a freeway along one of them; bridged over water every so often. |
| [Buildings](city-buildings/) | A building on each lot of a generated city, massed by the building generator: of the types that give the district's profile its share of houses, townhouses and flats and its dwellings per hectare (flats in residential growth and mixed-use zones and nearest centres first, townhouses on the narrowest lots), shops and offices in commercial zones, sheds in industrial ones, schools on public land; built in the district's era, or since for flats, townhouses and the houses rebuilt. |
| [Buildings generator](generate-buildings/) | Gives models a generator that places and masses a building on a site: a type from the typology library (`typologies`) the envelope and site allow, weighted by era, by the types of reference buildings built nearby in recent years and by the floors around it, placed behind its setbacks. |
| [Census regions](city-census-regions/) | SA2-like zones of a generated city: its SA1s joined by their SA2, with residents at the 2011, 2016 and 2021 Censuses and occupied dwellings by structure (the Time Series Profile's columns: earlier ones from the district profile's growth, flats taking more of it and houses less), dwellings, and the jobs located in them (the Working Population Profile's total) when blocks with jobs are wired. |
| [Census zones](city-census/) | Census-like zones for a generated city: its blocks grouped into SA1s of about `sa1_dwellings` dwellings, and those into SA2s of about `sa2_people` people, with the Census 2021 tables the configurations read (the General Community Profile's columns and vectors as the table imports give them): dwellings by structure from the buildings, and households by size, tenure and vehicles, residents by age and sex, median income and rent from the district's profile, leaning by each zone's mix of houses and flats (flats hold smaller households, rent more, have fewer cars). |
| [Centres and corridors](city-structure/) | A generated city's structure: its centre, the corridors radiating from it (where rail lines and radial roads run, as Melbourne's do), and activity centres along them, every few kilometres, the larger ones every third. |
| [Districts](city-districts/) | The land between a generated city's arterials, each piece given to a district, nearest the centre first (or towards a district's bearing), until the people its profile's density puts there reach the district's: so an inner suburb rings the centre, a middle ring follows, and a growth area reaches out one way. |
| [Facilities](city-facilities/) | Facilities in a generated city: schools, kindergartens, doctors, clinics, pharmacies, hospitals, libraries, supermarkets and depots as points with their kind and capacity. |
| [Fill gaps](generate-infill/) | Fills the missing values of the chosen columns from the rest of the data, differently in each of `draws` draws: each replication starts from one (replication r from draw r mod draws), so the gaps show in the spread of results. |
| [Fill suppressed parts](generate-fill-totals/) | For tables whose small cells are suppressed but whose rows give a total (jobs by industry and block, say): what the known parts don't account for is shared among the missing ones, differently in each of `draws` draws, around each part's share of the whole table, so every row adds up to its total. |
| [Freight tours](generate-freight-tours/) | A day of deliveries to firms from the depot nearest each, in tours built by cheapest insertion with time windows (Solomon 1987), as legs for a traffic model to drive: each firm receives a Poisson number of deliveries in proportion to its jobs, within its opening hours or a narrower window; each depot's trucks take them tour by tour until none fits the stops, windows or shift. |
| [Hold out values](generate-holdout/) | Hides some known values of the chosen columns, for scoring a filling against the truth: a share of each column's values chosen at random, or every value in one zone. |
| [Jobs](city-jobs/) | Jobs in a generated city: each district's profile's jobs per resident, by industry, shared among its buildings by floor area and how well each use suits each industry (manufacturing in sheds, retail in shops, education in schools, a little of most at home), and summed by block as the City of Melbourne's blocks hold them (CLUE). |
| [Land cover](city-land-cover/) | Land cover in a generated city: each mesh block's cover as shares of ESA WorldCover's eleven classes, drawn around its land use's composition, with its dominant class and tree canopy. |
| [Learn profiles](profile-learn/) | Profiles of real places: the scorecard's measures of streets, lots, buildings, density, demographics and jobs in each place, and the targets the city generator needs (street bearings and blocks, lot and footprint sizes, the Census-like tables as shares, jobs by industry, and the travel survey as cross-tables), written to a profile file of aggregate statistics only. |
| [Local streets](city-streets/) | Local streets in each district's land: the street generator (a modified grid turned to the arterials, with the blocks, stagger, cul-de-sacs and bends that best match), its targets the district profile's streets (bearings, blocks and their proportions, junctions, dead ends, how winding streets are). |
| [Lots](city-lots/) | Each block of a generated city subdivided by the lot generator, into lots of the sizes the district's profile has for the block's zone (or for all its residential lots); parks and public land stay whole. |
| [Material stocks](generate-materials/) | The materials in each building, where no inventory exists: its structure (reinforced concrete, masonry, steel frame or timber), as known or drawn by rules on its use, age and floors, and its floor area times material intensities drawn from RASMI's ranges for the region, use type and structure (Fishman et al. |
| [Mesh blocks](city-mesh-blocks/) | Mesh blocks covering a generated city's land, as the ABS's 2026 mesh blocks do: each block between streets (to the streets' middles) with the category its zone gives it, the land left rural as Primary Production, water as Water and railway land as Transport. |
| [New development](generate-new-development/) | Land developed between two dates, from the street networks before and after: the built-up land after (blocks of the `after` network no larger than `max_block`, grown by `gap` to take in their streets) less that before, cut along the major roads, in pieces of at least `min_area`. |
| [Parcels](city-parcels/) | A generated city's lots as a parcel layer, each with the use of the building on it as CLUE names uses (as the City of Melbourne's parcel data gives it): `Park/Reserve` for parks and public land without one, 'Unoccupied - Unused' for other lots without one. |
| [Planning overlays by rules](city-overlays/) | Heritage overlays for a generated city: clusters of residential and shopping blocks in districts laid out before 1945, a share of them, as Vicmap Planning's overlay layer gives them (the code in `ZONE_CODE`). |
| [Planning zones by rules](city-planning/) | Zones and overlays for a generated city, by rules rather than from a planning scheme: the blocks between its streets, each district's zoned to the shares of its profile's zones (Victoria Planning Provisions codes): commercial zones at activity centres, mixed use and residential growth round them and along corridors and arterials, neighbourhood residential on the quietest streets, industry clustered by the freeway or rail, parks by the river and spread out, public land (schools) spread out, general residential the rest. |
| [Profile data](generate-profile/) | Describes a layer's columns before they're filled: how many values are missing and where, each column's distribution, rank correlations between the number columns, and how clustered values and gaps are in space (Moran's I). |
| [Rail lines](city-transit/) | A generated city's rail lines: one along each corridor but the freeway's, beside its radial road, from the centre out, with stations every so often and at the activity centres they pass, and the land they run on (as OpenStreetMap maps railway land: `landuse` = railway), which [`city/districts`](../nodes/city-districts/) and [`city/streets`](../nodes/city-streets/) keep clear. |
| [Realism scorecard](generate-score/) | Scores filled or generated values against the truth, beside two naive baselines: the column's average, and a random draw from its known values. |
| [Score against profiles](profile-score/) | A generated city's districts measured as real places are measured, by the same code that learned the profiles: streets on urban land, lots, buildings and density on residential land (blocks in residential zones, with half their streets), demographics from the Census-like zones. |
| [Streets generator](generate-streets/) | Gives models a generator that lays out local streets in an area: a modified grid turned to the roads at its edge, with the blocks, stagger, cul-de-sacs and bends that best match the reference streets around it, joined to existing roads at spaced access points, off steep land. |
| [Subdivision](generate-subdivision/) | Gives models a generator that divides sites into lots fronting a street (oriented-box splits), with sizes drawn from the reference lots nearest each site. |
| [Suburb sale prices](city-prices/) | Each suburb's median sale price in 2021, houses or units and apartments, as the Victorian property sales reports give them (the year's column, '2021'): drawn from the spread of the suburbs' medians in its district's profile. |
| [Suburbs](city-localities/) | Suburbs of a generated city, as the ABS's suburbs and localities (SAL) give them: its SA2s, each a suburb of the same name, with their district's profile (which [`city/prices`](../nodes/city-prices/) draws prices from). |
| [Surface temperatures](city-surface-temperature/) | A summer afternoon's land surface temperature on a grid over a generated city, as a Landsat scene's surface temperature band gives it (°C, in `band_1`): each cell the mean over points within it of what covers the ground there (roofs 43 °C, roads 42, dry grassland 39, gardens and yards 35, parks 31, water 23: judged from Landsat scenes of Melbourne), with a little noise. |
| [Survey households](city-survey/) | Survey-like households for a generated city, drawn from each district's profile (the travel survey's cross-tables), a share of the district's households, with VISTA's fields and labels. |
| [Survey people](city-survey-people/) | The people of survey-like households, with VISTA's fields and labels: made again from the households' profile and number, so they match. |
| [Survey trips](city-survey-trips/) | The trips of survey-like households' people, with VISTA's fields and labels: chains of purposes, start times, distances and modes from the profile's survey tables, made again from the households' profile and number. |
| [Synthesise firms](generate-firms/) | Establishments by industry and size from jobs by zone and industry (CLUE's blocks, the Census place of work, the US LODES): each zone's jobs in an industry are split into establishments whose sizes follow a Zipf law (the share with at least s jobs falls as s^-shape; Axtell 2001 finds shape near 1), so every zone and industry keeps its jobs exactly. |
| [Synthesise population](generate-population/) | Synthetic households and people, zone by zone: survey households and their people (VISTA or the US NHTS, say) reweighted so that together they match each zone's Census tables at the household level and the person level at once (iterative proportional updating), then drawn as whole records, so each household keeps its people and their relationships. |
| [Synthetic terrain](city-terrain/) | Relief for a generated city: fractal hills, a regional fall towards one side and a meandering river in its valley, as a grid of heights (feed it to [`terrain/slope`](../nodes/terrain-slope/)) with the river's cells marked, and the river as polygons. |

## Adapters

| Node | |
|---|---|
| [Aggregate into polygons](adapter-aggregate/) | Summarises a field into the polygons that contain each row (cell centre or feature centroid): sum, mean, count, min or max. |
| [Apportion by weight](adapter-apportion/) | Moves counts (jobs, people) from one set of polygons to another in proportion to a weight on a grid: each `from` polygon's value is shared over the grid cells whose centres it holds by their weight, and each `to` polygon sums its cells. |
| [Combine](transform-combine/) | result = a (op) b, row by row. |
| [Concord classes](transform-concord/) | Values by one classification as values by another, row by row: jobs by a national industry classification's divisions as jobs by ISIC section, land cover by one product's classes as another's. |
| [Convert between layers](adapter-resample/) | Moves a field onto another layer of any kind: grid to grid, polygons to grid, parcels to zones, one value to every row. |
| [Convert numbers](transform-convert/) | result = value × scale + offset, with missing values (NaN) replaced by `fill`, converted to the chosen number type. |
| [Inside polygons](adapter-within/) | 1 for each row of a layer (cell centre or feature centroid) inside a polygon whose category matches `codes`, else 0. |
| [Interpolate between dates](transform-interpolate/) | A value between dated observations, row by row: linear between a at `at_a`, b at `at_b` and c at `at_c` (years since the start of the run), and held before the first and after the last. |
| [Look up polygon values](adapter-lookup/) | Gives each row of a layer (cell centre or feature centroid) the value of the polygon containing it, or `fill` where there is none. |
| [Rasterise polygons](adapter-rasterize/) | Copies a polygon field onto a grid: each cell takes the value of the polygon containing its centre, or `fill` where there is none. |
| [Reband ages](transform-reband/) | Values by one set of age bands as values by another, row by row: counts (people, households) split between the bands they overlap by the years they share, as if spread evenly within each band; rates (deaths or households per person) as the mean over the years each new band covers of the rates it overlaps, or over the people there when `weights` is connected. |
| [Recode categories](transform-recode/) | Turns text categories into numbers using a table of label -> value. |
| [Stack](transform-stack/) | Fields side by side as a list per row: x1, x2, … become the list's elements in order (places by level from a column per level, dwellings by type). |
| [Value by date](transform-by-year/) | Reads a list of values by date, row by row, at the run's date: an element for each date in `dates` (such as yearly medians imported as a list of columns, 2015 to 2025), linear between them or each held until the next, held before the first and after the last. |
| [Weighted mean](transform-weighted-mean/) | (a × weight a + b × weight b) ÷ (weight a + weight b), row by row. |

## Outputs

| Node | |
|---|---|
| [Indicator](output-indicator/) | Records a summary of any field over time in every replication. |
| [Record map](output-map/) | Records a field row by row (every zone, parcel or cell) at a few times in every replication, so a batch gives each row its own distribution: medians, ranges and chances of exceeding a value, mapped. |

## Views

| Node | |
|---|---|
| [Compare](view-compare/) | Compares two fields on the same layer, typically the same output of two simulations: b - a, b / a, or 1 where they differ. |
| [Map layer](view-map-layer/) | Shows a layer on the map, coloured by a field if one is connected. |
