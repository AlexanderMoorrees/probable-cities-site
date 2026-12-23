---
title: "Simulations"
description: "Put several simulations in one graph, chain them and compare them."
sidebar: {"order":3}
editUrl: false
---

A **simulation frame** is a box on the canvas: the models and indicators inside it run together as one simulation, with its own duration, seed and number of replications. A graph without frames is a single simulation.

**The run calendar**: with nothing selected, the inspector's run settings include **Starts**, the date the run's time 0 stands for (`2021`, `2021-07`, `2021-07-01` or a decimal year such as `2011.5`), and **Financial year ends** (month and day, `06-30` for Australia's, `03-31`, `12-31`), each shown in red when it can't be read. Models with dates read them (a node's own `start`, where it has one, overrides the run's); one that needs a date the graph doesn't give says which setting to fill in. A simulation frame without its own takes the graph's. Graphs saved before 0.3's generality pass open with their models' start dates kept and 30 June as the year end.

| Action | How |
|---|---|
| New simulation | **New simulation** (toolbar or Edit menu) frames the selected nodes, or the whole graph if it has no frames yet. Or right-click empty canvas, or right-click a node: **New simulation around these** |
| Put a node in a simulation | Drag it into the frame. A node belongs to the smallest frame its top-left corner is in (just inside the corner) |
| Move, resize | Drag the title bar (the nodes inside move with it); drag the bottom-right corner |
| Rename | Double-click the title bar, or edit the name in the inspector |
| Settings | Click the title bar: the inspector shows duration, seed and replications, the calendar, and which simulations it takes results from |
| Run | **Play**, **Step**, **Reset** and **Batch** on the title bar. Space plays or pauses the selected simulation |
| Delete | Right-click the title bar: **Delete simulation**. The nodes inside stay |

Nodes outside every frame are **shared**. Sources and adapters there prepare data for every simulation that uses them, and all of them get identical data. Models and indicators must be inside a frame. View nodes are always shared, even when drawn inside a frame.

**Chaining simulations.** Connect an output of a node in one simulation to an input of a node in another. The wire is drawn wider, with a label saying how results pass on. Select it (or right-click it) to choose:

| Mode | What the receiving simulation gets | Use it for |
|---|---|---|
| **End state** | The sender's state at the end of its run, once, before it starts | Continuing from another simulation's result (land use in 2035) |
| **At a chosen time** | The sender's state at that time, once | The same, from partway through |
| **Over time** | The sender's value at the matching time, on every step | One simulation driving another (a population model's yearly demand) |

New connections carrying a run-wide value (on the global layer, like `new_cells`) default to **over time**; others to **end state**. With **over time**, both simulations share a timeline: the follower reads the sender from where the follower starts (a simulation that continues another's 2035 state reads the population from 2035), so the sender must run at least that long. Results can't go into a source node (imports, grids), which is built before the run starts. Each replication of the receiving simulation uses the matching replication of the sender, so uncertainty carries through. Pressing Play on a simulation first runs what it depends on, in the background.

*Example:*

For example, a traffic model on today's network in one frame; a development model producing a future network in a second; and a second traffic model in a third frame, taking the second's network. A Compare node then shows how the two traffic results differ.
