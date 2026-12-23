---
title: "Profile data"
description: "Describes a layer's columns before they're filled: how many values are missing and where, each column's distribution, rank correlations between the number columns, and how clustered values and gaps…"
editUrl: false
---

`generate/profile`

Describes a layer's columns before they're filled: how many values are missing and where, each column's distribution, rank correlations between the number columns, and how clustered values and gaps are in space (Moran's I). The report shows with the node; `complete` marks the rows with every column known.

## How it works

Describes a layer's chosen columns before they're filled: values missing (and where: Moran's I of being missing), each column's distribution or shares, rank correlations between the number columns, and how clustered each is in space.

## Inputs

| Port | Carries | |
|---|---|---|
| `layer` | layer | The layer to describe. |

## Outputs

| Port | Carries | |
|---|---|---|
| `complete` | u8 on layer | 1 where every chosen column is known, 0 where any is missing. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `categories` |  | Category columns to work on, by name, separated by commas: each becomes an input of that name. |
| `neighbours` | 8 | Nearest rows each row is compared with for clustering (0: don't measure). |
| `numbers` |  | Number columns to work on, by name, separated by commas: each becomes an input of that name. |
