---
title: "Governance (zoning responder)"
description: "A planning authority that reviews zoning every few years."
editUrl: false
---

`governance/zoning_responder`

A planning authority that reviews zoning every few years. Pro-growth (stance above 0.5), it upzones eligible parcels, more so when housing has become expensive; protective (below 0.5), it downzones them and protects low-rise housing. Its stance is a parameter, or comes from a political model.

## How it works

A planning authority that reviews zoning every two years. Its stance runs from 0 (protective) to 1 (pro-growth); standing alone, it's the `stance` parameter.

- **Pro-growth** (above 0.5): multiplies the zoning factor on eligible parcels by `1 + upzone_rate × growth × (1 + price_response × price rise)`, where growth is (stance − 0.5) × 2. It also lifts a share (`lift_rate`) of the protection it added earlier.
- **Protective** (below 0.5): multiplies the factor by `1 − downzone_rate × protect`. It also protects a share (`protect_rate`) of eligible low-rise parcels: those built below `low_rise_fsr` and not already protected. This stands in for interim heritage or neighbourhood-character controls.

The factor stays between `min_factor` and `max_factor` (3).

**Inputs.** The base zoning (`base_fsr`, `base_protected`, `eligible`), plus two values from development through delayed connections: `current_fsr` (to find low-rise parcels) and `price_index`.

**Outputs.** The policies it produces, `max_fsr` and `protected`, and run-wide `zoning_factor` and `protected_share`.

## Inputs

| Port | Carries | |
|---|---|---|
| `parcels` | layer | Parcels (filled from the connected fields). |
| `base_fsr` | f64 on parcels | Maximum floor space ratio before this authority's changes (zoning rules). |
| `base_protected` | f64 on parcels | Protection before its changes (an overlay, say). |
| `eligible` | f64 on parcels | Where it may rezone (above 0); for example where housing is allowed. |
| `current_fsr` | f64 on parcels | Built floor space ratio now, to find low-rise housing (from development; connect with a delayed connection). |
| `global` | global layer | Run-wide values. |
| `stance` | f64 on global | 0 = protective, 1 = pro-growth (from a political model, or the parameter). |
| `price_index` | f64 on global | Housing price relative to the start (from development; delayed). |

## Outputs

| Port | Carries | |
|---|---|---|
| `max_fsr` | f64 on parcels | Maximum floor space ratio now. |
| `protected` | f64 on parcels | 1 where redevelopment is not allowed. |
| `zoning_factor` | f64 on global | Its factor on the base floor space ratio in eligible areas. |
| `protected_share` | f64 on global | Share of parcels protected. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `base_fsr` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Base floor space ratio when `base_fsr` isn't connected. |
| `downzone_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.08 | Fall in the zoning factor per review at a fully protective stance. (per review) |
| `lift_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Share of its added protection lifted per review at a fully pro-growth stance. (per review) |
| `low_rise_fsr` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Parcels built below this floor space ratio count as low-rise. |
| `max_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 3 | Highest zoning factor. |
| `min_factor` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Lowest zoning factor. |
| `price_response` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | How much a price rise speeds up upzoning (× (1 + response × rise)). |
| `protect_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Share of unprotected eligible low-rise parcels protected per review at a fully protective stance. (per review) |
| `stance` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.5 | Stance when `stance` isn't connected: 0 protective, 1 pro-growth. |
| `time_step` | 2 years | How much simulated time one step of this model covers. |
| `upzone_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Rise in the zoning factor per review at a fully pro-growth stance. (per review) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
