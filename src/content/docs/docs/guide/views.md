---
title: "Views"
description: "Draw layers on the map and compare simulations."
sidebar: {"order":6}
editUrl: false
---

| Node | What it does |
|---|---|
| **Map layer** | Draws a layer on the map. Connect a field to **value** to colour it (or just a layer to draw it in one colour), and one to **height** to stand polygons up in 3D (with **height**, the top of the range in metres, or **height_is_metres**). Set the ramp, opacity, outlines, line width, a fixed colour range, and **hide_zero** to leave rows that are 0 undrawn so layers beneath show through |
| **Compare** | Two fields on the same layer, row by row: **difference** (b - a), **ratio** (b / a) or **changed** (1 where they differ). Connect its result to a Map layer. The inspector shows its summary (rows, how many aren't zero, mean, min, max) |

Views read each simulation's current state, so they update while either side plays. Before you press anything, every simulation is set up in the background and shows its **starting values** (a simulation that continues another first runs that one, out of sight, to get its starting state); this is redone a moment after each edit, for simulations that haven't been played or stepped. After **Run all** or **Batch**, each simulation shows the end of its first run (one you are playing or stepping keeps its own state); Play, Step or Reset return to the interactive run. Frame buttons work while a simulation is setting up: what you press runs once it's ready. A view of shared data shows it from the simulation you last selected. Static data (imports, grids, networks and other layers built from them) shows straight away, with nothing run: the app prepares it in the background as you edit. The inspector says what each view is showing, or what it is waiting for (for example "Setting up 'Later'…", or why a simulation couldn't be set up). The **Map layers** window switches them on and off for viewing (the graph keeps them) and puts them in order: the top of the list is drawn on top (at first by kind, points over lines over areas over grids, then later nodes over earlier). Without any Map layer nodes, the map shows every layer of the current simulation, styled in the **Layers** window. With them, the **Layers** window is still there (closed at first, beside **Map layers**): the current simulation's layers lie beneath the map layers, off until you switch one on there, and are styled there as in the quick look.
