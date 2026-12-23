---
title: "Activity plans"
description: "Each synthetic person's day of trips, from the travel survey day of the person they were copied from (VISTA's trips), placed where they live: home is home, a workplace or school is kept for the day's…"
editUrl: false
---

`generate/activity_plans`

Each synthetic person's day of trips, from the travel survey day of the person they were copied from (VISTA's trips), placed where they live: home is home, a workplace or school is kept for the day's later visits, and other places are drawn from the destinations suiting the trip's purpose, by size and by how near their distance is to the survey trip's. Gives the trips as lines from place to place, leaving at the survey's times, with the survey's purpose and mode.

## How it works

Before the run: each synthetic person's day, the VISTA survey day of the person they were copied from (`seed_person`, the population's copy of `persid`), its trips in order, at their times, with their purposes and modes, and each place found again around the person's home: home is home (`home_purposes`); a workplace or school (`keep_purposes`) is kept for the day's later visits; other places are drawn from the `destinations` whose `kind` suits the purpose (`purposes`: 'Education = Education and Training; Buy Something = Retail Trade'), by `size` (jobs) × a Gaussian on how far the distance is from the survey trip's (÷ `detour` 1.3; `spread` a third of it wide). People who can drive (`licence` among `licences`, or 18 and over) are marked. Gives a `trips` layer of lines with `departure`, `person`, `order`, `purpose`, `survey_mode`, `distance` (straight, km), `survey_distance` and `can_drive`, sampled as the people are.

## Inputs

| Port | Carries | |
|---|---|---|
| `people` | person layer | Synthetic people (from 'Synthetic population'), at home. |
| `seed_person` | category on people | The survey person each was copied from (VISTA's persid, copied by 'Synthetic population' as a person category). |
| `licence` | category on people | Each person's driving licence (VISTA's carlicence, or the US NHTS's DRIVER, copied), for `can_drive`. Unconnected: everyone 18 or over can drive. |
| `age` | f64 on people | Each person's age, for `can_drive` when `licence` isn't connected. |
| `survey_trips` | layer | The survey's trips (VISTA's trips table, or the US NHTS's, as records). |
| `trip_person` | category on survey\_trips | The survey person making each trip (persid). |
| `trip_order` | f64 on survey\_trips | Its place in the person's day (tripno). |
| `trip_start` | f64 on survey\_trips | When it leaves, minutes after midnight (startime). |
| `trip_distance` | f64 on survey\_trips | Its length on the roads, km (cumdist). |
| `trip_purpose` | category on survey\_trips | What it's for: the purpose at its end (destpurp1). |
| `trip_mode` | category on survey\_trips | How it was made (linkmode). |
| `destinations` | layer | Places trips go to (establishments, blocks, zones). |
| `size` | f64 on destinations | How many trips each draws, relatively (jobs). |
| `kind` | category on destinations | What each is (industry), for `purposes`. |

## Outputs

| Port | Carries | |
|---|---|---|
| `trips` | trip layer | The people's trips: lines from origin to destination. |
| `departure` | f64 on trips | Seconds after midnight the trip leaves. |
| `person` | f64 on trips | The person making it (row of the people). |
| `order` | f64 on trips | Its place in the person's day (1 first). |
| `purpose` | category on trips | What it's for (the survey's purpose). |
| `survey_mode` | category on trips | How the survey trip was made (for mode choice to calibrate to). |
| `distance` | f64 on trips | Straight-line length, km. |
| `survey_distance` | f64 on trips | The survey trip's length on the roads, km. |
| `can_drive` | f64 on trips | 1 if the person making it can drive, 0 if not (for mode choice). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `detour` | 1.3 | Road distance ÷ straight-line distance, to turn the survey's distances into straight lines. |
| `home_purposes` | `At or Go Home` | Purposes that end at home, separated by '\|'. |
| `keep_purposes` | `Work Related \| Education` | Purposes whose first place is kept for the day's later trips of the purpose, separated by '\|'. |
| `licences` | see the app | Licences that let a person drive, separated by '\|'. |
| `purposes` |  | Which destinations suit which purposes, separated by ';': purposes, '=', the destinations' kinds (alternatives joined by '\|'). `Education = Education and Training; Buy Something = Retail Trade \| Accommodation and Food Services`. Purposes not named go to any destination. |
| `spread` | 0.33 | How far from the survey trip's distance a destination may be, as a share of it (the Gaussian's width; at least 500 m). |
