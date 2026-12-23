---
title: Documentation
description: How to install Probable Cities, run your first simulation, build your own graph and look up any node.
---

**New here?** [Install the app](start/install/), then [run your first simulation](start/first-run/). It takes about ten minutes and needs no data.

**Ready to build?** [Make your first graph](tutorials/first-graph/) from an empty canvas, or [compare a policy](tutorials/compare-a-policy/) on the sample city.

**Looking something up?**

- The [user guide](guide/interface/) covers each part of the app.
- The [node reference](nodes/) lists every node with its ports, parameters and defaults.
- The [sample projects](tutorials/samples/) each start from a question, such as whether schools will have room for a growth area's children.

## Words used here

| Word | Meaning |
|---|---|
| Graph | A project: nodes, the wires between them, and their settings. Saved as a `.ron` file. |
| Node | One piece of a graph. It might be a model, a data source, a policy, a conversion or a map. |
| Port | Where a wire joins a node. Inputs are on the left, outputs on the right. |
| Layer | A set of places, such as parcels, zones, buildings or grid cells. |
| Field | One value for each place in a layer, such as the people in each zone. |
| Simulation | The models that run together. One graph can hold several. |
| Replication | One run of a simulation, with its own draw of everything uncertain. |
| Batch | Many replications of the same simulation. |
| Indicator | A single number recorded over time, such as total dwellings. |
