---
title: "Settings and recovery"
description: "Performance, appearance, recovery copies and crash logs."
sidebar: {"order":11}
editUrl: false
---

**Edit → Settings** (Ctrl+,):

- **Performance and files**: whether files read once are kept in the import cache, where it is and how large it may grow (with its current size and a button to clear it); a memory limit for the replications a batch runs at once (a limit runs fewer at once, never fewer in total); and how many threads batches use. The command line keeps using `PC_CACHE_DIR`, `PC_CACHE_MAX_MB` and its own flags, and those variables, when set, decide for the app too. Cache changes apply at the next start.
- **Startup and recovery**: reopen the last graph at start; keep a **recovery copy** of unsaved changes every few minutes (2 by default). The copy is written beside the crash log, never over your graph file, and removed when you save or close normally; if the app crashes, the next start offers to recover it (the graph opens with the changes still unsaved) or discard it.
- **Appearance**: dark (the default), light, or as the system is; interface scale from 80% to 200%.
- **New graphs**: the duration, replications and seed a new graph starts with.

Settings are kept with the app's preferences. **Reset to defaults** puts them all back.

**If the app crashes**, what went wrong is written to `crash.log` in the settings folder (`%APPDATA%\Probable Cities\data` on Windows, `~/.local/share/probablecities` on Linux, `~/Library/Application Support/Probable-Cities` on macOS): the version, system, time, the graph that was open, where it failed and a backtrace. The next start says so once, with buttons to open the folder and copy the details for a bug report, and doesn't reopen the last graph in case it was the cause. The same happens after an exit no error handler sees (running out of memory, the process being killed, a power cut): each running app holds a marker file, removed when it closes normally. The log keeps the newest 512 KB.

Files are read in the background, so opening a graph whose large files haven't been read before doesn't freeze the window: the canvas, inspector and menus work while they load. A node whose file is being read says "reading the file…" and keeps its connections (its file's columns appear when it's done); connections to it aren't reported as problems until then. A panel in the corner lists what's loading: each file being read and each graph being prepared, with its current step (for an OpenStreetMap history: the pass over the file, matching to the date, checking each year's opening dates), a progress bar, the time so far and, once there's enough to go on, about how long is left. Files read once are saved in the import cache, so the next open takes seconds. Up to three files read at once (one OpenStreetMap history at a time: each holds a region's history in memory), and the simulations share one preparation of the graph.
