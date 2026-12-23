---
title: "Command line, Python and agents"
description: "Drive Probable Cities without the desktop app."
sidebar: {"order":12}
editUrl: false
---

Probable Cities can be driven without the desktop app, by an agent over the Model Context Protocol or from Python. Both go through the same commands: a session holds one graph, changes it, runs batches and experiments of it as background jobs and reads their results.

## Commands

Every command takes a JSON object and gives one back. A command that changes the graph runs on a copy, kept only if it succeeds: one that fails, or panics, leaves the graph as it was. Unknown parameters are refused, so a typo isn't ignored. Node parameters are checked against their type's descriptor (ranges, choices, whether a value may be uncertain), and `types.describe` gives each one's JSON schema, default, unit and documentation from the same descriptor.

| Command | What it does |
|---|---|
| `graph.new`, `graph.open`, `graph.save` | Start, open (`.ron`) or save a graph. Saving writes a file (see below); saving into another folder rewrites relative data paths so they still find the same files, as the app's Save As does |
| `graph.describe` | Nodes (type, simulation, parameters set), connections, simulations and run settings |
| `graph.validate` | Every problem, with its node |
| `graph.set_run` | Replications, seed and duration (years) of the graph or of one simulation |
| `simulation.add` | A simulation frame; nodes added into it run as one simulation, and several chain |
| `types.search`, `types.describe` | Find node types; one type's ports and parameter schemas |
| `node.add`, `node.remove`, `node.rename`, `node.set_params`, `node.describe` | Nodes by name (or number), with parameters; `node.describe` gives the ports as resolved (an import's columns included) and the connections |
| `edge.connect`, `edge.disconnect` | Connections as `node.port`, optionally delayed (for feedback loops) |
| `run.start`, `run.status`, `run.cancel`, `run.forget` | A batch in the background: a job number, its progress, stopping it (the replications already finished are kept as its results, marked `cancelled`), and letting it go to free its results. A batch whose results would need more memory than `memory_limit_gb` (default 8) fails before it runs |
| `results.indicators` | Indicators summarised across replications (mean, 5th, 50th, 95th percentiles), at the end or over time |
| `results.maps`, `results.map` | Recorded maps; one summarised row by row (median, mean, percentiles, standard deviation, 90% range, chance above or below a value) with the highest rows, and with `render` drawn as a PNG |
| `results.export` | Series, summaries and maps as CSV and Parquet. Writes files |
| `experiment.list`, `experiment.define`, `experiment.remove` | The graph's experiments: factors (`{"param": "node.param", "values": "prior"}`, or with `range`, `levels` or `choices`; `{"variant": "node", "types": [...]}`), outcomes (`{"indicator": name}` or `{"map": name, "row": label}`, `"rows_starting"` or neither for its total; `"at"`: end, mean, max, min, sum or years; `"target"` for calibration, `"above"`/`"below"` for scenario discovery) and a design (`{"kind": "morris", "trajectories": 20}`, `sobol_indices`, `latin_hypercube`, `sobol_points`, `factorial`, `one_at_a_time`, `history_matching`, `abc`, `drivers_held` with `permutations`, `levers` with `points`); a factor can be a group of parameters set together (`{"group": name, "levels": [...], "members": [{"param": "node.param", "values": [one per level]}]}`). Results carry `attribution` (drivers held: each group's Shapley value, alone and last, with spreads) and `levers` (each lever's effect, the draws where it works and where) |
| `experiment.start`, `experiment.results`, `experiment.export` | An experiment in the background (followed with `run.status`); its analysis (each outcome's factors ranked by Sobol total index, Morris μ* or rank correlation, scenario discovery's boxes, calibration's distributions, and the report); its files and, for a calibration, the calibrated graph. Exporting writes files |

Parameter values: numbers, booleans and strings as they are; a duration as `{"years": 5}`; a table as an object; an uncertain value as a distribution, `{"triangular": [min, mode, max]}`, `{"uniform": [min, max]}`, `{"normal": [mean, sd]}`, `{"truncated_normal": [mean, sd, min, max]}`, `{"lognormal": [mu, sigma]}`, `{"beta": [alpha, beta]}` or `{"choice": [a, b, …]}`; `null` puts a parameter back to its default.

## MCP server

`pc mcp [graph.ron] [--allow-writes]` serves the Model Context Protocol on standard input and output: every command is a tool (dots as underscores: `node_add`, `results_map`), with its parameter schema, and a rendered map comes back as an image. Saving graphs and exporting results write files, which the server allows only with `--allow-writes`; a refusal is a tool result the agent reads, not a protocol error. Reading a graph, and the data files it names when it runs, is what a run does anyway: the server reads any file the user running it can, so give an agent a graph only from folders you'd let it read. It keeps the latest eight jobs, letting the oldest finished one go when another starts.

With Claude Code: `claude mcp add probable-cities -- pc mcp --allow-writes` (with `pc` on the `PATH`, or its full path). Other MCP clients take the same command.

## Python

:::note
The Python package isn't in the downloads yet. It's built from the source, which opens at 1.0. This section shows what it does.
:::

The `pc` package needs Python 3.9 or later, pandas and pyarrow, and GeoPandas and Shapely for zones.

```python
import pc

g = pc.open("examples/synthetic_city_of_melbourne.ron")
g.set_params("prices_2021", trend={"triangular": [-0.01, 0.02, 0.05]})
res = g.run(replications=200)          # waits; run(wait=False) and res.wait() to do something meanwhile
res.summary()                          # indicators: mean, p05, p50, p95 by simulation and time
res.series()                           # every replication: replication, indicator, time_years, value
res.map("people_map_record")           # a recorded map, every replication and zone
z = res.zones("people_map_record")     # a GeoDataFrame: each zone's mean and quantiles at the end
z.plot(column="p50")
```

Graphs can be built too (`pc.new`, `add_node`, `connect`, `set_params`, `set_run`, `save`), and every command is there as `g.command("types.search", query="prices")`. Errors are `ValueError`s, and a failed change leaves the graph as it was. Parameters are keywords, or a `params` dict for a name the method takes itself (`g.set_params("x", params={"node": 1})`); NumPy numbers are fine, NaN and infinity are refused. Ctrl-C while waiting stops the batch, keeping the replications that had finished; a `Results` let go (deleted, or out of scope) frees its job. A session is used from the thread that made it. Results come through Parquet files in a temporary folder (written once per batch), zones from the layer's geometry as WKB.
