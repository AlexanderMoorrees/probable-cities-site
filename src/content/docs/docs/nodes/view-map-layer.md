---
title: "Map layer"
description: "Shows a layer on the map, coloured by a field if one is connected."
editUrl: false
---

`view/map_layer`

Shows a layer on the map, coloured by a field if one is connected. Connect a layer or field from any simulation or from shared data; the map shows that simulation's current state.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The layer to draw (or connect just a field). |
| `value` | any or category on layer | Field that colours the layer. Unconnected: one colour. |
| `mask` | any on layer | Rows where this is 0 are left out, for example a grid's `inside` to leave the sea blank. |
| `height` | any on layer | Field that stands polygons up as blocks, or raises a grid as terrain (elevation), in a tilted (3D) view. Unconnected: flat. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `exaggeration` | 1 | A grid raised as terrain is drawn this many times as high (relief is slight beside kilometres of ground). |
| `fixed_range` | off | Keep the colour scale at min..max instead of fitting the values (keeps changes comparable while a run plays, or between maps). |
| `height` | 0 | Height of the top of the range in metres, when `height` is connected (0: a tenth of the layer's size). |
| `height_is_metres` | off | The height field is in metres (a building's height): drawn as it is. |
| `hide_zero` | off | Don't draw rows whose value is 0 or missing, so layers beneath show through (useful for `changed` comparisons). |
| `max` | 1 | Top of a fixed colour scale. |
| `min` | 0 | Bottom of a fixed colour scale. |
| `opacity` | 1 | 0 is invisible, 1 is solid. |
| `outline` | on | Draw polygon outlines. |
| `ramp` | `viridis` | Colours for numbers. One of `viridis`, `inferno`, `blues`, `diverging`. |
| `width` | 1.5 | Line width or point size, in screen points. |
