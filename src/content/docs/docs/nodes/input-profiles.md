---
title: "Profiles over the day and year"
description: "A year's amount (electricity, water, charging) spread over months, types of day and hours by a profile, so models of networks see peaks while every calendar year's total is kept: each step, the…"
editUrl: false
---

`input/profiles`

A year's amount (electricity, water, charging) spread over months, types of day and hours by a profile, so models of networks see peaks while every calendar year's total is kept: each step, the amount falling in the step, and a representative day of it by hour (the step's busiest day, or its first weekday or weekend day) with its peak. Profiles are data: built-in neutral shapes (flat, residential, commercial and industrial electricity, residential water, home vehicle charging; solar output from the sun's height at a latitude), or a .ron file, or a .csv table of profile, day\_type, hour, value and optionally month.

## How it works

A yearly amount spread over each step by a profile (months × type of day × hours), every calendar year adding up; with a representative day's 24 hours and peak (the step's busiest day, or its first weekday or weekend day). Built-in neutral shapes (`shapes/neutral.ron`), solar output from the sun's height at `latitude`, or `.ron`/`.csv` profiles.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | Where the yearly amounts are (zones, buildings, or the global layer). |
| `annual` | f64 on layer | The amount a year in each row (kWh, kL), a rate read as it stands each step. |

## Outputs

| Port | Carries | |
|---|---|---|
| `total` | f64 on layer | The amount falling in this step. |
| `daily` | f64 on layer | The representative day's amount. |
| `hourly` | \[f64; 24\] on layer | The representative day's amount in each hour from midnight. |
| `peak` | f64 on layer | The representative day's busiest hour's amount (a rate an hour). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `day` | `busiest` | The step's day its hours stand for: the one whose busiest hour is highest (as networks are sized), or the step's first weekday or weekend day. One of `busiest`, `weekday`, `weekend`. |
| `file` |  | Profiles: a .ron file or a .csv table (profile, day\_type, hour, value, month optional). Empty: the built-in neutral shapes. |
| `latitude` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Latitude for solar output (the built-in `solar`): set the place's. (°) |
| `profile` | `flat` | The profile to use: built in, flat, residential\_electricity, commercial\_electricity, industrial\_electricity, residential\_water, home\_vehicle\_charging, daytime\_vehicle\_charging, space\_heating, space\_cooling, cooking or solar; or one of the file's. |
| `start` |  | The date the run starts, if not the run's (a date or a decimal year). Empty: the run's. |
| `time_step` | 1 month | How much simulated time one step of this model covers. |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
