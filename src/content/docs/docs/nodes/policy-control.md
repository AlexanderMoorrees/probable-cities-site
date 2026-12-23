---
title: "Policy control"
description: "Changes a control field (a zoning cap, a protection flag, a cost) where and when the policy applies: inside the extent, from 'start' until 'end', and while an optional condition holds."
editUrl: false
---

`policy/control`

Changes a control field (a zoning cap, a protection flag, a cost) where and when the policy applies: inside the extent, from `start` until `end`, and while an optional condition holds. With a `chance` below 1 it is a shock: each year from `start` it begins with that chance and lasts `duration` years, and each replication records whether it happened. Chain several to stack them: each applies on top of the one before.

## How it works

Changes a control where and when it applies:
- **Where:** `extent` above 0. Unconnected, it applies everywhere. Use **Inside polygons** to target an overlay, for example `HO*` for heritage.
- **When:** from `start` to `end` years (0 means never ends), and, optionally, while the run-wide `condition` input is above or below `threshold`.
- **Effect:** `set`, `scale`, `add`, `cap` (at most) or `floor` (at least), by `amount`. `amount` can be a distribution, for uncertain policy strength.
- **Outputs:** `result` (the control with the policy applied) and `active` (1 while it applies).
- **Shocks**: with `chance` below 1, it is something that may or may not happen: each year from `start` until `end` it begins with that chance (each replication draws its own) and lasts `duration` years (0: the rest of the run), and it can begin again after. Its beginnings and ends go in the event log (`events.parquet`), and `pc run` reports a batch's results split by whether the shock happened.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Layer the control is on (filled from `value` or `extent`). With nothing connected to it, `value` or `extent`: one run-wide value, e.g. a migration rate that changes after a few years. |
| `value` | f64 on layer | The control before this policy (unconnected: `base` everywhere). |
| `extent` | f64 on layer | Where it applies: rows above 0 (unconnected: everywhere). For example an overlay from 'Inside polygons'. |
| `global` | global layer | Run-wide values. |
| `condition` | f64 on global | A run-wide value the policy can watch (for example a vacancy rate). |

## Outputs

| Port | Carries | |
|---|---|---|
| `result` | f64 on layer | The control with this policy applied. |
| `active` | f64 on global | 1 while the policy applies, else 0. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `amount` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | The effect's amount (can be uncertain: each replication samples it). |
| `base` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Control value when nothing is connected to `value`. |
| `chance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Below 1, a shock: the chance each year, from `start` until `end`, that it begins (each replication draws its own). Its beginnings and ends go in the event log, so results can be split by whether it happened. (per yr) |
| `duration` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | How long a shock lasts once begun (0: for the rest of the run); it can begin again after. (yr) |
| `effect` | `set` | set: amount; scale: × amount; add: + amount; cap: at most amount; floor: at least amount. One of `set`, `scale`, `add`, `cap`, `floor`. |
| `end` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Years into the run when it stops applying (0: it doesn't). (yr) |
| `start` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Years into the run when it starts to apply. (yr) |
| `threshold` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Threshold for `when`. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
| `when` | `always` | Apply only while `condition` is above or below the threshold. One of `always`, `condition above`, `condition below`. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
