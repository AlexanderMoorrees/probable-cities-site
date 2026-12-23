---
title: Build your first graph
description: Wire up population growth and land use from an empty canvas, then run it a hundred times.
sidebar: { order: 1 }
---

You'll build a small simulation of a growing region. A population model decides how much land is needed, and a land-use model decides where it goes. The finished graph has five nodes.

![The finished graph: a grid and a population model feed a land-use model, and two indicators record the results](../../../../assets/t-canvas.png)

The same graph ships as `examples/ca_growth.ron`, if you'd like to check yours against it.

## 1. Add the nodes

Choose **File → New**. Find each node by typing its name in the search box on the left, then drag it onto the canvas. Double-click a node's title to rename it.

| Node | Rename it to |
|---|---|
| [Synthetic grid](../../nodes/grid-synthetic/) | `grid` |
| [Population (logistic)](../../nodes/population-logistic/) | `population` |
| [Land use (constrained CA)](../../nodes/land-use-constrained-ca/) | `ca` |
| [Indicator](../../nodes/output-indicator/) | `urban_share` |
| [Indicator](../../nodes/output-indicator/) | `population_total` |

## 2. Set their parameters

Click a node to see its parameters in the inspector on the right. Leave anything not listed here as it is.

| Node | Parameter | Value |
|---|---|---|
| `grid` | `centres` | 5 |
| `population` | `initial_population` | 250000 |
| `population` | `carrying_capacity` | 1500000 |
| `population` | `persons_per_cell` | 120 |
| `urban_share` | `stat` | `share_eq` |
| `population_total` | `stat` | `sum` |

`share_eq` measures the share of cells equal to a target. The target is 1 by default, and 1 means urban.

## 3. Connect them

Drag from an output on the right of a node to an input on the left of another. Ports that can't take the wire are dimmed.

| From | To |
|---|---|
| `grid` · `grid` | `ca` · `cells` |
| `grid` · `land_use` | `ca` · `initial_land_use` |
| `grid` · `suitability` | `ca` · `suitability` |
| `population` · `new_cells` | `ca` · `demand` |
| `ca` · `land_use` | `urban_share` · `value` |
| `population` · `population` | `population_total` · `value` |

Look at the **Problems** tab at the bottom. It should say there are none.

## 4. Watch it grow

Click an empty part of the canvas. In the run settings on the right, set **Duration** to 30 years, **Seed** to 42 and **Replications** to 100.

Press **Play** and switch to **Map**. In the **Layers** window, colour the grid by `ca.land_use`.

![The map after 30 years, with urban land in teal and land that can't be built on in yellow](../../../../assets/t-played.png)

Urban land is teal and spreads from the five centres. Yellow is land that can't be built on, such as water.

## 5. Make it uncertain

You don't know exactly how fast the region will grow, so say so. Click `population`, then the **~** beside a number to give it a distribution:

| Node | Parameter | Distribution |
|---|---|---|
| `population` | `initial_population` | Normal, mean 250000, sd 10000 |
| `population` | `growth_rate` | Truncated normal, mean 0.025, sd 0.01, from 0 to 0.08 |
| `ca` | `randomness` | Uniform, from 0.5 to 1.5 |

## 6. Run the batch

Click **Run batch**, then open **Batch results**.

![The spread of urban share across 100 runs](../../../../assets/t-batch.png)

After 30 years the region has about 450,000 people on average, and nine runs in ten end between about 300,000 and 590,000. Urban land covers about 1.5% of the grid, and between 1.0% and 1.9% in nine runs in ten.

Save the graph with **File → Save**. You can also run it without the app:

```sh
pc run my-graph.ron --out results
```

That writes every run to `results/series.csv` and a summary to `results/summary.csv`.

## Next

- [Compare a policy](../compare-a-policy/)
- [How uncertainty works](../../guide/uncertainty/)
