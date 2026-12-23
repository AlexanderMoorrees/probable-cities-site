---
title: "Political (elections)"
description: "Local elections between a pro-growth and a protective platform."
editUrl: false
---

`political/election`

Local elections between a pro-growth and a protective platform. Each group of voters (renters and owners, by age) turns out and votes with its own probability; renters lean further towards growth as housing gets expensive, and a random campaign swing makes close elections uncertain. The winner's stance is the output, for a governance model. Standing alone, the electorate is the profile in its parameters; connect a demographics model to `voters` to make it change.

## How it works

Local elections between a pro-growth and a protective platform, at the start and then every four years.

**Electorate.** Six groups: renters and owners, each aged 18–34, 35–54 and 55+. Each group turns out at its age's rate and supports growth with its own probability. Renters lean further to growth as housing gets expensive (`affordability_effect` × price rise). Each election has a campaign swing shared by everyone (`swing_sd`), so close elections can go either way.

**Result.** The winning platform's stance (0.85 or 0.15) is the output, along with the growth platform's vote share. A tie keeps the council in office (the protective platform at the first election). With no electorate (no voters, as a delayed connection reads at the start) there's no election: the stance stays as it was, or neutral at the start, and the vote share is missing.

**Static fallback.** When `voters` isn't connected, the electorate is the `voters_*` parameters: 2021 Census adults in the City of Melbourne (135,700 aged 18+), split by tenure. The support and turnout defaults are assumptions:

| Group | Voters | Support for growth | Turnout |
|---|---|---|---|
| Renters 18–34 | 68,560 | 0.62 | 0.55 |
| Renters 35–54 | 19,200 | 0.55 | 0.70 |
| Renters 55+ | 6,050 | 0.45 | 0.80 |
| Owners 18–34 | 12,100 | 0.45 | 0.55 |
| Owners 35–54 | 15,710 | 0.35 | 0.70 |
| Owners 55+ | 14,110 | 0.28 | 0.80 |

With these numbers the expected growth vote is about 51%, a close race, so the result varies between replications.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `voters` | \[f64; 6\] on global | Adults by group: renters 18–34, 35–54, 55+, then owners (unconnected: the profile parameters). |
| `price_index` | f64 on global | Housing price relative to the start (from development; delayed). |

## Outputs

| Port | Carries | |
|---|---|---|
| `stance` | f64 on global | The winning platform's stance: 0 protective, 1 pro-growth. |
| `growth_share` | f64 on global | Share of the vote for the growth platform at the last election. |

## Parameters

| Parameter | Default | |
|---|---|---|
| `affordability_effect` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.3 | Rise in renters' support for growth per unit rise in the price index. |
| `growth_platform` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.85 | Stance of the growth platform when it wins. |
| `protective_platform` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.15 | Stance of the protective platform when it wins. |
| `support_owners_18_34` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.45 | Probability that a voter in this group supports the growth platform. |
| `support_owners_35_54` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.35 | Probability that a voter in this group supports the growth platform. |
| `support_owners_55_plus` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.28 | Probability that a voter in this group supports the growth platform. |
| `support_renters_18_34` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.62 | Probability that a voter in this group supports the growth platform. |
| `support_renters_35_54` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.55 | Probability that a voter in this group supports the growth platform. |
| `support_renters_55_plus` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.45 | Probability that a voter in this group supports the growth platform. |
| `swing_sd` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.03 | Standard deviation of each election's campaign swing (shared by all voters). |
| `time_step` | 4 years | How much simulated time one step of this model covers. |
| `turnout_18_34` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.55 | Share of this age group that votes. |
| `turnout_35_54` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.7 | Share of this age group that votes. |
| `turnout_55_plus` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.8 | Share of this age group that votes. |
| `voters_owners_18_34` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 12100 | Adults in this group, when `voters` isn't connected. (people) |
| `voters_owners_35_54` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 15710 | Adults in this group, when `voters` isn't connected. (people) |
| `voters_owners_55_plus` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 14110 | Adults in this group, when `voters` isn't connected. (people) |
| `voters_renters_18_34` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 68560 | Adults in this group, when `voters` isn't connected. (people) |
| `voters_renters_35_54` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 19200 | Adults in this group, when `voters` isn't connected. (people) |
| `voters_renters_55_plus` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 6050 | Adults in this group, when `voters` isn't connected. (people) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
