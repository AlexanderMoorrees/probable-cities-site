---
title: "Material stocks"
description: "The materials in each building, where no inventory exists: its structure (reinforced concrete, masonry, steel frame or timber), as known or drawn by rules on its use, age and floors, and its floor…"
editUrl: false
---

`generate/materials`

The materials in each building, where no inventory exists: its structure (reinforced concrete, masonry, steel frame or timber), as known or drawn by rules on its use, age and floors, and its floor area times material intensities drawn from RASMI's ranges for the region, use type and structure (Fishman et al. 2024, from the Heeren and Fishman database). In `draws` draws, each replication starting from one.

## How it works

The materials in each building where no inventory exists. Its structure (reinforced concrete, masonry, steel frame, timber) is what's known, or drawn by `rules` on its use type, age and floors. The defaults are judgement for Melbourne: houses before 1920 masonry 0.6, timber 0.4 (brick terraces and weatherboard); 1920–1990 timber 0.7, masonry 0.3 (brick veneer on timber frames, and double brick); later timber 0.85, masonry 0.1, steel 0.05; flats under four floors masonry 0.6, concrete 0.4, taller concrete; non-residential of four floors or more concrete 0.8, steel 0.2, older than 1945 masonry 0.7, concrete 0.3, otherwise steel 0.5, concrete 0.3, masonry 0.2. Floor area is the footprint times floors (or `floor_area`), and each of eight materials (concrete, brick, wood, steel, glass, plastics, aluminium, copper) is floor area times an intensity drawn from RASMI's ranges for the region, use type and structure (Fishman et al. 2024, from the Heeren and Fishman 2019 database; Australia and New Zealand by default), mixing a part common to every building of a kind (`shared`) with the building's own. A CSV of one's own intensities in the same form can stand in for RASMI's workbook. Outputs tonnes of each material and in all, the structure and its provenance, the use type and the floor area, all pooled; draw k takes draw k of any input another generator drew.

The rules make 64% of houses timber-framed and 34% masonry. Two cautions: OpenStreetMap maps garages and sheds as buildings too, and they're counted as what the infill makes them (houses, mostly), so floor space is high; and every structure is drawn, since no record gives one. Replacing the rules' shares with a survey of Kensington's buildings, or RASMI's ranges with measured intensities (a CSV), are where the earlier Kensington study could come in.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The buildings: footprints (their area times floors is the floor area) or points with a floor area. |
| `use` | category on layer | Each building's use, as `functions` names them. |
| `year` | any or category on layer | Its construction year, for the rules (NaN where unknown; numbers written as text are read as numbers). |
| `floors` | any or category on layer | Its floors above ground, for the rules and the floor area (1 where unknown). |
| `floor_area` | f64 on layer | Its gross floor area in m², where known (otherwise footprint area × floors). |
| `structure` | category on layer | Its structure, where known (C, M, S, T, or words such as concrete, brick, steel, timber). |

## Outputs

| Port | Carries | |
|---|---|---|
| `function` | category on layer | RASMI's use type (RS, RM, NR). |
| `structure_type` | category on layer | The structure (this replication's draw where it wasn't known). |
| `structure_provenance` | u8 on layer | 0 known, 2 drawn by the rules. |
| `floor_area_m2` | f64 on layer | The floor area used. |
| `dwellings` | f64 on layer | Dwellings it holds, where not known: a single-family building (RS) one, a multifamily one (RM) its floor area ÷ `dwelling_size` (at least one), others none. For the households placed in it (a population's `capacity`) and the projects that rebuild it. |
| `concrete_t` | f64 on layer | Tonnes of concrete (this replication's draw). |
| `brick_t` | f64 on layer | Tonnes of brick (this replication's draw). |
| `wood_t` | f64 on layer | Tonnes of wood (this replication's draw). |
| `steel_t` | f64 on layer | Tonnes of steel (this replication's draw). |
| `glass_t` | f64 on layer | Tonnes of glass (this replication's draw). |
| `plastics_t` | f64 on layer | Tonnes of plastics (this replication's draw). |
| `aluminum_t` | f64 on layer | Tonnes of aluminum (this replication's draw). |
| `copper_t` | f64 on layer | Tonnes of copper (this replication's draw). |
| `materials_t` | f64 on layer | Tonnes of the eight materials together. |
| `stock_t` | \[f64; 8\] on layer | Tonnes of each material, as one vector in the order above (a ledger stock's start; 0 where not counted). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `draws` | 20 | How many different draws (1: the median intensities and the likeliest structures, the same in every replication). |
| `dwelling_size` | 85 | Gross floor area per dwelling in a multifamily (RM) building, m², for `dwellings`. |
| `functions` | see the app | Which uses are which of RASMI's types, separated by ';': RS (single-family), RM (multifamily) or NR (non-residential), '=', the uses (alternatives joined by '\|'). Uses not listed are `other`. |
| `other` | `NR` | What uses not listed in `functions` are: non-residential, or not counted. One of `NR`, `none`. |
| `path` | `data/rasmi/MI_ranges_20230905.xlsx` | RASMI's ranges workbook (MI\_ranges\_\<date>.xlsx, from Zenodo, CC BY 4.0), or a CSV of the same form with a `material` column (your own intensities). |
| `region` | `OECD_AUNZ` | RASMI's region (its R5\_32 code): OECD\_AUNZ is Australia and New Zealand. |
| `rules` | see the app | Structures for buildings whose structure isn't known, separated by ';': a use type, conditions on year or floors (optional), '=', each structure's share (C concrete, M masonry, S steel, T timber). The first that matches applies. |
| `shared` | 0.5 | How much buildings of a kind share their deviation from the typical intensity (0: each on its own, so the total is nearly certain; 1: all together). |
