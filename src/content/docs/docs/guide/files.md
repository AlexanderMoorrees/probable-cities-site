---
title: "Files and packages"
description: "Save graphs, relink moved data, and package a project to share."
sidebar: {"order":10}
editUrl: false
---

Graphs are RON files (`.ron`). The app warns before closing, opening or starting a new graph with unsaved changes. Recent files and the centre layout are remembered between sessions, and the graph open when the app closed is reopened at the next start.

**Missing files.** When a graph opens (or is recovered) and files its nodes read aren't where it says, because the graph or its data moved or it came from another machine, the **Missing files** window lists them: each node (and the parameter, when it isn't the node's main file), the file it looks for (hover for where it looked) and what's become of it. Every file a node reads counts: imports' files, each file of a mosaic, of a table in parts and of a raster's masks, the reuse models' kinds, the city generator's profiles and RASMI's workbook, including a default a node relies on.

- **Locate…** opens the file dialog (a folder dialog for GTFS feeds and File Geodatabases) to choose where the file is now. Other nodes reading the same file follow it.
- With **Look for the others where I locate one** (on by default), the other missing files are looked for in the place you chose, keeping the folders between, so a data folder that moved is relinked in one go: `C:\data\vicmap\zones.shp` located at `D:\data\vicmap\zones.shp` finds `C:\data\abs\sa2.shp` at `D:\data\abs\sa2.shp`; failing that, a file of the same name beside the one located. Files found this way say **Found**.
- **Ignore** leaves that node's file as it is; **Ignore all** leaves every file not yet located and closes the window, keeping what you located.

Once nothing is left missing, the window closes and the new paths go into the graph as one undo step (relative when inside the graph's folder, as with **Browse…**), with a summary in the status bar; save to keep them. Ignored files stay as they were, are reported in **Problems**, and can be chosen in the inspector later. Files nodes write (a learned profile) aren't looked for.

**Saving in another folder** (Save As) rewrites every relative file path so it still names the same file: each path of a mosaic, a table in parts or a raster's masks, a file a node writes, a relative default a node relies on (which is then written into the graph), and the region preset when it is a `.ron` file.

**Package…** (File menu) copies the graph into a new folder with every file it reads, its paths pointing at the copies, so the folder can be zipped and sent, or moved, and opened as it is, as Adobe's apps' **File > Package** does. Choose where the folder goes and its name (`<graph> Package` beside the graph by default); before anything is written the window lists what will be copied, its size, who reads each file, and any files that are missing. **Package** copies on a background thread with a progress bar; **Stop** removes what was copied. The open graph, unsaved edits included, is what's packaged; it stays open and unchanged.
- Every file the Missing files window counts goes, with the files a shapefile, raster or GeoPackage needs beside it (`.dbf`, `.shx`, `.prj`, `.cpg`, world files, `.aux.xml`, `-wal` and the like), whole folders (GTFS feeds, File Geodatabases) and a region preset file. Built-in names (the economy's `sample` table) aren't files and stay as they are.
- Files inside the graph's folder keep their place; files from elsewhere go into `linked/` (`linked/2/…` when two have the same name); files nodes write outside the graph's folder go to `output/`, so a packaged graph never writes outside its package.
- Missing files aren't copied; the packaged graph names them in full, so the Missing files window says where they were when the package opens.
- `Package report.txt` in the package lists each file copied, where from and who reads it, what was missing, and a reminder that data keep their licences: some (Snapshot's, Open Electricity's) allow no sharing, so check before sending.
- From the command line: `pc package <graph> --out <folder>` (`--dry-run` prints the report and writes nothing).
