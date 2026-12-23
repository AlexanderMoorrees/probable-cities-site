---
title: "Resolution"
description: "Run the same models on parcels, zones or grids of any size."
sidebar: {"order":4}
editUrl: false
---

The same configuration can run at different resolutions: change the data a model runs on (parcels, a 10 m grid, a 1 km grid) and leave the rest. Connections convert between layers as needed, and models with parameters in physical units, such as **Land use (area-based CA)** (demand in hectares a year, neighbourhood in metres), mean the same at every scale.

A Map layer's **mask** leaves out rows where it is 0, for example a grid's `inside` to leave the sea blank.

The map shows one coordinate system at a time: that of the first visible map layer. Layers in another system are left out and listed at the top of the map; switch layers off in **Map layers** to see them.

Imports can keep only some features with **where**, for example `STE_NAME26 != Other Territories` or `MB_CAT26 = Residential, Commercial` (a trailing `*` matches any ending).

**Import raster** reads a GeoTIFF (land cover, elevation, population, temperature) as a grid with an output per band. Say what its pixels hold (**values**: measurements, counts or classes) so cells combine them correctly. To put it on a model's grid, connect that grid to its **extent**: cells then match one for one. Connect a band straight into a model on zones and each zone takes its cells' mean, sum or majority.
