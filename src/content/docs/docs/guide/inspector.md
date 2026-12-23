---
title: "The inspector"
description: "Set parameters, distributions, connections and model variants."
sidebar: {"order":7}
editUrl: false
---

Numbers can be dragged or typed. Parameters marked as uncertain can hold a distribution instead of a single value: click **~** next to the number, then pick the distribution and its parameters. Each replication of a batch samples its own value.

Every parameter naming files has a **Browse…** button (a folder dialog for GTFS feeds and File Geodatabases, a save dialog for a file the node writes; a raster's masks are typed). Files inside the graph's folder are stored as relative paths, with `/`, so a project folder can be moved or shared, between Windows and Linux too.

**Editors by what a parameter is**. The text box always takes typing; beside it, and on a line under it saying what the text means (a coordinate system's name, a box's size, how many conditions or entries) or what's wrong with it:

- **Coordinate systems** (`target_crs`, `crs`): **Choose…** opens a list to search by name or EPSG code, in any order and case (`MGA zone 55`, `vicgrid`, `7855`), suggesting the map's, the data's and common ones before you type.
- **Boxes** (`bbox`): **Draw**, then drag a box on the map (Esc cancels); **View** takes the ground the map shows. Either is written in the layer's coordinates (after reprojection), converted from the map's when they differ. The node's box is outlined on the map while it's selected.
- **Points** (`supplier_at`, `recycler_at`, `landfill_at`): **Pick**, then click the map, in the buildings' coordinates; shown on the map while the node is selected.
- **Dates** (`as_of`, `opened_since`, GTFS `date`): **Choose…** opens a calendar: a year, a month or a day where the parameter takes any of them.
- **Filters** (`where`): **Edit…** opens a window, like QGIS's expression builder: one condition per line, buttons for the operators (`=`, `!=`, `>` … on imports; tables take `=` and `!=`), the file's fields (an import's attributes, with `area` or `length`; a table's columns) and the chosen field's values with how many rows have each. **Insert field** (or double-clicking a field) and clicking a value put them where the cursor is, with the spacing they need. Each line is checked as you type, columns the file hasn't are caught, and the window says how many rows the filter keeps, read as the import reads it. **Apply** sets it as one undo step.
- **Rules and lists of entries** (`rules`, `functions`, `structures`, `setbacks`, `schedule`, `types`, `tenures`, `purposes`, the population's tables …): **Edit…** opens the same window with one entry per line, and the fields and values the entries name (the buildings' uses for `functions`, the seed households' columns for their tables). A raster's `mask` opens it too, one rule per line, with **Insert file…** to browse for each file.
- **Columns** (`numbers`, `categories`, `key_column`, `household_id`, `dwelling_type` …): **Choose…** lists the columns of the node's own file, or of the layer wired into it, with whether each holds numbers or text; for lists, each click adds a column or takes it out.
- **Values** (`codes`, `uses`, `residential`, `home_purposes`, the zone to hold out …): **Choose…** lists the values of the field wired in, or of the column another parameter names, most common first, with their counts.
- **Sheets, GeoPackage tables, GTFS feeds**: **Choose…** lists those in the file or folder.

Lists of the node's own file are read in the background (the import's cache answers when it can); those of wired data come from the data before any run, so they show once it's prepared.

While a replication is running, changing a model's number (by editing it, or by undo) takes effect from its next step, and stays in effect after **Reset**. Other changes (sources, connections, whole numbers, distributions, names) mark the run as out of date; **Reset** rebuilds it.

Text fields (names, label tables, value lists) apply when you press Enter or click elsewhere; Esc cancels.

**Connections** that convert between layers say how (each target row combining the source rows inside it, or taking the one it lies in), how many rows have nothing under them, and whether it happens once (from source data) or every step. **Method** picks mean, sum, majority, min or max (automatic follows what the input measures); **Samples per cell edge** puts polygons onto a grid by several points per cell, so a cell over several polygons takes each by area. **Make it a node** replaces the automatic conversion with a **Convert between layers** node with the same settings (one undo step). Connections between time steps choose **latest**, **mean** or **sum**.

**Approximation.** A model with alternative implementations shows a **Variant** list; switching keeps the connections and parameters that fit and says what it dropped. A model on a grid shows the grid's cell size as its **Resolution**, editable in place. Each model shows its share of the cost, and the simulation (or, without frames, the run settings) an **Estimate**: time per run and for the batch on this machine's cores, and memory for shared data and per run. Estimates come from the last setup and are a guide for comparing settings.
