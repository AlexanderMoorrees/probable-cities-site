---
title: Compare a policy
description: Delay the sample city's upzoning by ten years and measure what the delay costs.
sidebar: { order: 2 }
---

In the sample city, upzoning starts in year 5. What if the council took ten years longer? You'll change one number, run both simulations again and compare them.

If you haven't yet, [run the sample as it comes](../../start/first-run/) so you have something to compare with.

## 1. Find the policy

Open `synthetic_city.ron`. In the **Upzoned** frame, click the red node called `upzoning`. It's a [Policy control](../../nodes/policy-control/), and three of its parameters matter here:

- `effect` is `set`, so it replaces the usual infill allowance.
- `amount` is a uniform distribution from 2 to 4. How far the upzoning goes is uncertain, and each run draws its own.
- `start` is 5, the year it begins.

## 2. Change when it starts

Set `start` to 15. Choose **File → Save As** and give the graph a new name, so the sample stays as it was.

## 3. Run and compare

Click **Run all**. Then open **Compare simulations** to see both simulations' indicators on one chart. At year 25:

| House price index | Middle run | Nine runs in ten fall between |
|---|---|---|
| No upzoning | 2.9 | 1.7 and 4.4 |
| Upzoning from year 15 | 2.7 | 1.7 and 3.8 |
| Upzoning from year 5 | 2.4 | 1.7 and 3.0 |

Waiting ten years gives up more than half of the policy's effect on the middle run.

## Why the comparison is fair

Both simulations have the same seed. Run 37 of one faces the same migration, price trend and chance events as run 37 of the other. The gap between them comes from the policy, not from luck.

If you copy a simulation to test your own policy, keep its seed the same for this to hold.

## See where it matters

In **Batch results**, open **Maps**. Choose the prices map, then pick the other simulation under **Compared with**. **Show on map** colours each zone by the difference. Click a zone to see how it varies across runs.

## Next

- [Policies](../../guide/policies/) explains targeting a place, a period or a condition.
- [Running and results](../../guide/running/) covers experiments, which vary many settings at once.
