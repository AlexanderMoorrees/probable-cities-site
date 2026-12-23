---
title: "GTFS timetable"
description: "Reads public transport timetables (GTFS Schedule feeds) for one day: the stops, and every trip's rides from stop to stop, for routing on the timetable (transit accessibility)."
editUrl: false
---

`import/gtfs`

Reads public transport timetables (GTFS Schedule feeds) for one day: the stops, and every trip's rides from stop to stop, for routing on the timetable (transit accessibility). Feeds hold a window of service (Victoria's, 90 days; other agencies' from days to a year); the day is a chosen weekday a week into it, or a given date. Several feeds (trains, trams, buses) are read together.

## How it works

Reads public transport timetables (GTFS Schedule) for one day: `path` (a feed's folder, or the folder holding several) and `feeds` (folders under it read together, comma-separated: in Victoria's download, 1 regional trains, 2 metropolitan trains, 3 trams, 4 buses, 5 regional coaches, 6 regional buses, 10 interstate, 11 SkyBus). Feeds hold a rolling window of service (Victoria's, 90 days); the day is the first `weekday` (Wednesday) at least a week into the window, past its first days, or a given `date`. Calendars and their exceptions decide what runs, and stops with no time (not timepoints) get times between the timed ones. `target_crs` is required: stops are given as latitude and longitude and go into the zones' projected system. Outputs a **stops** layer (platforms and stops, not the stations themselves) with `departures` that day, `station` (shared by a station's platforms), `name` and `feed`; and a **connections** layer, every trip's ride from one stop to the next, with `trip`, `from`, `to`, `departure`, `arrival` (seconds after midnight, past 86,400 after midnight) and `route`. The node reports the day and how many stops, trips and rides it read.

## Outputs

| Port | Carries | |
|---|---|---|
| `stops` | network node layer | Stops and platforms (stations themselves left out). |
| `connections` | network link layer | Every trip's ride from one stop to the next that day, trip by trip in order of the stops (not drawn). |
| `departures` | f64 on stops | Trips leaving the stop that day. |
| `station` | u32 on stops | The station the stop is a platform of, as a number its platforms share (a stop in no station has one of its own). |
| `name` | category on stops | The stop's name. |
| `feed` | category on stops | The feed (folder) the stop is in. |
| `trip` | u32 on connections | The trip (a number for each). |
| `from` | u32 on connections | The stop it leaves (row in `stops`). |
| `to` | u32 on connections | The next stop (row in `stops`). |
| `departure` | u32 on connections | Leaves at, seconds after the day's midnight (past 86,400 for trips after midnight). |
| `arrival` | u32 on connections | Arrives at, seconds after the day's midnight. |
| `route` | category on connections | The trip's route (feed and GTFS route id). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `date` |  | A particular day instead, YYYY-MM-DD. Empty: the weekday above. |
| `feeds` |  | Folders under `path` to read together, separated by commas (Victoria's: 2 metropolitan trains, 3 trams, 4 buses; elsewhere a folder an operator). Empty: `path` is the feed. |
| `path` |  | Folder holding the feed (stops.txt, trips.txt, stop\_times.txt, calendars), or the folders of several. Relative paths are relative to the graph file. |
| `target_crs` |  | Projected coordinate system for the stops, e.g. EPSG:7855 (MGA zone 55) or EPSG:32632 (UTM 32N): the zones', since walks to and between stops are measured in it. Required: feeds give latitude and longitude. |
| `weekday` | `wednesday` | The day of the week to read: the first such day at least a week into the feeds' window, past its first days (which often still carry the last window's exceptions). One of `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`, `sunday`. |
