---
title: Run your first simulation
description: Open the sample city, run it a hundred times with and without a policy, and read the results.
sidebar: { order: 2 }
---

The sample `synthetic_city.ron` is a made-up city of about 52,000 people. It asks one question. **If the city allows more homes in its built-up areas, what happens to prices and rents over 25 years?**

## 1. Open it

Choose **File → Open** and pick `synthetic_city.ron` from the `examples` folder. The app generates the city's streets, lots, buildings and residents, which takes a few seconds.

![The node canvas with the Baseline simulation's models wired together](../../../../assets/app-canvas.png)

The picture is zoomed in on the first of two large blue frames, which are the simulations. **Baseline** keeps today's zoning. **Upzoned** has the same models, and allows two to four times as much infill from year 5. Everything outside the frames is shared, so both start from the same city.

## 2. Watch one run

Click **Play** on the Baseline frame's title bar, then switch to **Map** at the top right. The map updates as the years pass. Drag to pan, scroll to zoom, and hold the right mouse button to tilt into 3D.

## 3. Run the batch

Click **Run all** in the toolbar. Each simulation runs 100 times. On two processor cores that takes about ten to thirty seconds.

## 4. Read the results

Open **Batch results** at the bottom of the window.

![The city in 3D, with a chart of population across 100 runs below it](../../../../assets/app-3d.png)

The chart shows the middle run as a line, with bands around half and nine tenths of the runs. Choose the simulation on the right and the indicator on the left. At year 25 you should see:

| | Baseline | Upzoned |
|---|---|---|
| House price index, middle run | 2.9 | 2.4 |
| Nine runs in ten fall between | 1.7 and 4.4 | 1.7 and 3.0 |
| Renters in rental stress, middle run | 49% | 43% |

Upzoning lowers prices in the middle run. It does more for the expensive futures than the cheap ones: the top of the range falls from 4.4 to 3.0, and the bottom barely moves.

Population is the same in both, because in this sample migration doesn't respond to the policy.

:::note
This city is invented. The result shows how these models behave with these assumptions. It isn't evidence about a real place.
:::

## Next

- [Change the policy and compare again](../../tutorials/compare-a-policy/)
- [Build a graph from scratch](../../tutorials/first-graph/)
