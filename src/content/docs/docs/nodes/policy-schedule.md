---
title: "Tax schedule"
description: "A progressive schedule that changes on dates (land tax, transfer duty, income tax), applied to a value on any layer at the run's date: the tax, and the marginal and average rates."
editUrl: false
---

`policy/schedule`

A progressive schedule that changes on dates (land tax, transfer duty, income tax), applied to a value on any layer at the run's date: the tax, and the marginal and average rates. Each line of `schedules` is a period, the date it applies from and its brackets separated by ';', each 'THRESHOLD → BASE + RATE%' (the base amount plus the rate on the value above the threshold), 'THRESHOLD → RATE% of all' or 'THRESHOLD → BASE'; nil below the first threshold. The default is Victoria's land tax.

## How it works

A progressive schedule that changes on dates, applied to a value on any layer at the run's date (`start`): `tax`, `marginal_rate` and `average_rate`. `schedules` has a period a line, the date it applies from, a colon and space, then brackets separated by `;`: `THRESHOLD → BASE + RATE%` (the base amount plus the rate on the value above the threshold), `THRESHOLD → RATE% of all` (on the whole value, as Victoria's duty from $960,000) or `THRESHOLD → BASE` (a flat amount); nil below the first threshold. The default is Victoria's land tax (2009–2021, 2022–23, the COVID debt repayment plan's 2024–2033, then 2022–23's again).

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Filled automatically from the connected fields. |
| `value` | f64 on layer | What is taxed: a holding's site value, a price, an income. |

## Outputs

| Port | Carries | |
|---|---|---|
| `tax` | f64 on layer | The tax on the value under the schedule in force. |
| `marginal_rate` | f64 on layer | The rate on another dollar. |
| `average_rate` | f64 on layer | The tax over the value (0 for a value of 0). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `schedules` | see the app | One period a line: the date it applies from (2024-01-01), a colon and space, then its brackets separated by ';' (see the node's description). Victoria's land tax by default (rules/au.ron, where duty and income tax are written the same way). |
| `start` |  | The date the run starts (time 0), YYYY-MM-DD, YYYY-MM, YYYY or a decimal year, if not the run's (Run settings). Empty: the run's. |
| `time_step` | 1 year | How much simulated time one step of this model covers. |
