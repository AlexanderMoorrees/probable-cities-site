---
title: "Import raster"
description: "Reads a GeoTIFF or cloud-optimised GeoTIFF (land cover, elevation, population, surface temperature…) as a grid, with one output per band; no-data pixels are missing values."
editUrl: false
---

`import/raster`

Reads a GeoTIFF or cloud-optimised GeoTIFF (land cover, elevation, population, surface temperature…) as a grid, with one output per band; no-data pixels are missing values. The grid covers the raster, or the `extent` layer when one is connected: a grid layer is matched cell for cell, and another layer is covered with cells of `cell_size` placed as Grid from extent places them. Only the part of the file under the grid is read, from the most detailed overview that fits in memory. Connect a band to a model on zones (SA2s, US tracts, suburbs) and each zone takes its cells' mean, sum or majority, by what the values are.

## How it works

A GeoTIFF or cloud-optimised GeoTIFF as a grid layer with one output per band, `band_1`, `band_2`…. No-data pixels are missing values. The grid covers the raster in its own system, with cells on its pixels; or, with a layer connected to `extent`, matches that grid cell for cell, or covers that layer as Grid from extent would with the same `cell_size`. Parameters: `path`; `values`, what the pixels hold: **measurements** (heights, temperatures, shares: averaged), **counts** (people or dwellings per pixel: summed, so totals are kept) or **classes** (land cover: the most common, as categories labelled with the class values); `target_crs` (empty: the extent's, else the raster's); `cell_size` (0: the pixel's size there, coarser if the grid would hold more than 50 million values); `resampling` (auto aggregates where cells are at least 1.5 pixels across, otherwise takes the nearest pixel, or bilinear for measurements; nearest, bilinear, cubic and aggregate on request; classes are never blended); `bbox` in the grid's coordinates; `scale` and `offset` (value × scale + offset, first: Landsat surface temperature in °C is scale 0.00341802, offset −124.15); `mask`, other files on the same pixels that leave pixels out, `FILE: RULE` separated by `;`, the rule `bits 1, 2, 3, 4` (any of those bits set: Landsat's QA_PIXEL cloud, cirrus and shadow flags) or a comparison such as `< 100` (Landsat's ST_CDIST: within 1 km of cloud); and `shares`, class values of band 1 (`215, 112, 220`) given as outputs `share_215`… with each cell's share of its pixels in that class, for zones' impervious, vegetated and water shares from land cover. Several files separated by `;` in `path` (tiles, or scenes of different days, with masks given one file per raster, separated by commas) are one mosaic on the grid covering all of them; `mosaic` says how they meet: `first` (the first file with data), `mean`, `matched` (each file shifted by its median difference from the files before it where at least 400 cells overlap, then filling gaps: one level across scenes of different days) or `matched_mean` (shifted the same way, then averaged: several clear days of the same places). Only the part of the file under the grid is read, at full detail when that is at most 16 pixels a cell (or 4 million samples), otherwise from the most detailed overview that holds it. Counts are read at full detail up to 120 million samples, so totals are kept; a larger window comes from an overview, each pixel scaled by the pixels it stands for, and totals are then approximate. A band connected to a model on zones gives each zone the mean, sum or majority of the cells whose centre is in it (no data left out, for classes too). Reads uncompressed, Deflate, LZW, PackBits and JPEG files of any integer or floating-point type, in strips or tiles, chunky or planar, with EPSG codes or a projection of their own; not Zstandard or WebP compression, sinusoidal grids (MODIS), plain TIFFs without georeferencing, or files over the web.

## Inputs

| Port | Carries | |
|---|---|---|
| `extent` | layer | Layer to cover (optional): a grid to match, or any layer to cover. |

## Outputs

| Port | Carries | |
|---|---|---|
| `grid` | grid layer | The raster's grid. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `bbox` |  | Keep only part of the grid: 'xmin, ymin, xmax, ymax' in the grid's coordinates. Empty keeps all. |
| `cell_size` | 0 | Cell edge length. 0: the raster's pixel size (coarser if the grid would hold more than 50 million values). Ignored when the extent is a grid. (CRS units) |
| `mask` |  | Leave out pixels by other files on the same pixels: 'FILE: RULE', several separated by ';' (for a mosaic, one file per raster in the same order, separated by commas: 'A\_QA.TIF, B\_QA.TIF: bits 3'). RULE is 'bits 1, 3, 4' (out where any of those bits is set, counting from 0) or a comparison such as '\< 100' (out where it holds). Landsat: 'QA\_PIXEL.TIF: bits 1, 2, 3, 4' leaves out cloud and cloud shadow, 'ST\_CDIST.TIF: \< 100' pixels within 1 km of cloud. Empty: none. |
| `mosaic` | `first` | How several files make one grid: first (each cell from the first file with data there, in the order listed), mean (the mean of the files with data there), matched (as first, each file's measurements first shifted by the median difference from the files before it where they overlap, so scenes of different days sit on one level: list the reference scene first) or matched\_mean (as mean, each file first shifted to the mean of the files before it where they overlap: several days of scenes averaged on the first's level; list each file after one it overlaps). One of `first`, `mean`, `matched`, `matched_mean`. |
| `offset` | 0 | Added to pixel values after `scale`. |
| `path` |  | File to read (.tif, .tiff), or several separated by ';' to make one mosaic (tiles, or satellite scenes covering an area together). Relative paths are relative to the graph file. |
| `resampling` | `auto` | How cells take their values: auto aggregates where cells are at least 1.5 pixels across (mean, sum or majority of the pixels in each cell) and otherwise takes the nearest pixel (bilinear for measurements); nearest, bilinear and cubic sample at each cell's centre (classes are never blended). One of `auto`, `nearest`, `bilinear`, `cubic`, `aggregate`. |
| `scale` | 1 | Pixel values are multiplied by this, then `offset` is added, before anything else (Landsat surface temperature in °C: scale 0.00341802, offset -124.15). |
| `shares` |  | Class values of band 1 to give each cell's share of, e.g. '215, 112, 220' for DEA Land Cover's artificial surface, natural vegetation and water: an output `share_215` per class, the share (0–1) of the cell's pixels with data. Empty: none. |
| `target_crs` |  | Coordinate system of the grid, e.g. EPSG:7855 (MGA zone 55) or EPSG:32632 (UTM 32N). Empty: the extent layer's, else the raster's. |
| `values` | `measurements` | What the pixels hold: measurements (heights, temperatures, shares; averaged), counts (people or dwellings per pixel; summed, so totals are kept, approximately if the part read is over 120 million pixels) or classes (land cover; the most common, as categories). One of `measurements`, `counts`, `classes`. |
