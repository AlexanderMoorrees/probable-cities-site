---
title: "Labour market"
description: "A region's labour force, employment, unemployment, vacancies and wages each quarter."
editUrl: false
---

`labour/market`

A region's labour force, employment, unemployment, vacancies and wages each quarter. The labour force is people × participation, by age and sex where the population is given by age; participation follows its trend and falls as unemployment rises above its normal rate (discouraged workers). Labour demand is positions, filled and vacant, moving with the jobs wired in (the economy's, or a series) or a growth rate and shocks. A share of the employed separate and hires fill vacancies from the unemployed by a Cobb–Douglas matching function with constant returns, solved on the stocks each month ends with; the flows hold the normal unemployment rate with the start's positions (the start's rate unless set), so the start is a steady state at it. Wages follow a wage curve (elasticity about −0.07) with a lag.

## How it works

A region's labour force, employment, unemployment, vacancies, hires and wages each quarter. The labour force is people × participation: by age band and sex when the population comes by age (`population_by_age`, in `population_bands`, with `female_share`), else people aged 15 and over × `participation`. Participation follows its trend (`participation_index`, or `participation_growth`) and falls by `participation_response` (1.25) × the rise of unemployment above its normal rate, as a share of itself, solved with unemployment each quarter. Positions (jobs filled and vacant) move with `labour_demand` (the economy's total jobs, or a series) or `demand_growth` and `demand_shocks` (`2030 -1%`). Separations (`separation`, 12.7% a year) leave positions open; hires fill them from the unemployed by a Cobb–Douglas matching function with constant returns (α 0.6), solved on the stocks each month ends with, set so the flows are steady at the normal rate (`normal_unemployment`; 0, the default, takes the start's `unemployment`, 4.87%, so the start is a steady state), with vacancies at `vacancy_rate` (2.3%) of positions at the start; a normal rate the start's positions couldn't hold is refused. The participation given is the start's. Wages relative to trend (`wage_trend`, any index taken relative to its first value, or `wage_growth`) follow the wage curve (u ÷ u*)^−0.07 with a year's lag; `price_index` (likewise) gives real wages. Outputs: the stocks and rates, positions, vacancies, hires and separations (flows), the job-finding rate, tightness (vacancies per unemployed person), wage and real wage indexes, the growth a year of people aged 15 and over (`working_age_growth`, for the housing market's adult growth), and the labour force and participation by age band. Defaults are the ILO's world in 2025 and cross-country sources, none a place's.

## Inputs

| Port | Carries | |
|---|---|---|
| `global` | global layer | Run-wide values. |
| `population_by_age` | \[f64; 11\] on global | People in the region by age band (`population_bands`), e.g. the population model's ages summed over zones. Unconnected: `working_age` × `participation`. |
| `female_share` | \[f64; 11\] on global | With `population_by_age`: the share of women in each band. Unconnected: half. |
| `working_age` | f64 on global | People aged 15 and over, when `population_by_age` isn't connected (e.g. a population model's total × the share aged 15 and over). |
| `labour_demand` | f64 on global | Jobs in the region (e.g. the economy's total jobs, or a series): positions move with them relative to the first value known. Unconnected: `demand_growth` and `demand_shocks`. |
| `participation_index` | f64 on global | Participation's trend, any index (e.g. a series), taken relative to its first known value. Unconnected: `participation_growth`. |
| `wage_trend` | f64 on global | Wages' trend, any index (e.g. the nation's wage index), taken relative to its first known value: the region's wages are this times the wage curve's factor. Unconnected: `wage_growth`. |
| `price_index` | f64 on global | Consumer prices, any index (e.g. the CPI), taken relative to its first known value, for real wages. Unconnected: unchanged. |

## Outputs

| Port | Carries | |
|---|---|---|
| `labour_force` | f64 on global | People employed or looking for work now. |
| `employed` | f64 on global | People employed now. |
| `unemployed` | f64 on global | People looking for work now. |
| `unemployment_rate` | f64 on global | Unemployed ÷ labour force now. |
| `participation_rate` | f64 on global | Labour force ÷ people aged 15 and over now. |
| `working_age_population` | f64 on global | People aged 15 and over now. |
| `working_age_growth` | f64 on global | Growth a year of people aged 15 and over over the step (the change in its log ÷ the step in years; unknown, NaN, at the start): for the housing market's adult growth. From a population that changes once a year it is 0 in three quarters and four times the year's in the fourth, which a quarterly reader sums correctly over the year. |
| `positions` | f64 on global | Labour demand now: jobs filled and vacant. |
| `vacancies` | f64 on global | Positions open now. |
| `vacancy_rate` | f64 on global | Vacancies ÷ positions now. |
| `hires` | f64 on global | People hired from unemployment in the step. |
| `separations` | f64 on global | People losing their jobs in the step. |
| `job_finding_rate` | f64 on global | Hires a year per unemployed person, this step. |
| `tightness` | f64 on global | Vacancies per unemployed person now. |
| `wage_index` | f64 on global | Wages relative to the start (1): trend × the wage curve's factor. |
| `real_wage_index` | f64 on global | Wages relative to the start over prices relative to the start. |
| `labour_force_by_age` | \[f64; 11\] on global | With `population_by_age`: the labour force by age band now (NaN otherwise). |
| `participation_by_age` | \[f64; 11\] on global | With `population_by_age`: participation by age band now, women and men together (NaN otherwise). |

## Parameters

| Parameter | Default | |
|---|---|---|
| `demand_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Labour demand's growth a year, when `labour_demand` isn't connected. (1/yr) |
| `demand_shocks` |  | Lasting changes to labour demand when `labour_demand` isn't connected: 'year change' entries separated by ';' (e.g. '2030 -1%'), from the step whose middle is past the date. |
| `matching_elasticity` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.6 | α: hires' elasticity in the unemployed (vacancies' is 1 − α). |
| `matching_trend` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Growth a year of matching efficiency (hires for the same unemployed and vacancies). (1/yr) |
| `normal_unemployment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | The normal unemployment rate, which the flows hold when demand and the labour force are steady and which participation and wages answer: unemployment moves from the start's rate towards it (0: the start's). |
| `participation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.608 | Participation of people aged 15 and over, when `population_by_age` isn't connected. |
| `participation_female` | `{"0-14":0,"15-24":0.348,"25-54":0.641,"55-64":0.487,"65+":0.148}` | Participation by age band, women. |
| `participation_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Growth a year of participation's trend, when `participation_index` isn't connected. (1/yr) |
| `participation_male` | `{"0-14":0,"15-24":0.495,"25-54":0.92,"55-64":0.742,"65+":0.286}` | Participation by age band, men, keyed '0-14', '15-24', '25-54', '55-64', '65+'. |
| `participation_response` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1.25 | Participation's fall, as a share of itself, per unit rise of the unemployment rate above its normal rate: 1.25 lowers participation by 0.25% when unemployment is 0.2 points above normal. |
| `population_bands` | `0, 5, 15, 20, 25, 35, 45, 55, 65, 75, 85` | The age bands of `population_by_age` by their lower edges, the last open (default: the population model's, 0–4, 5–14, 15–19, 20–24, 25–34, … 85+). |
| `separation` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.127 | Share of the employed who lose their jobs and look for another, a year (0.127: 1.06% a month). (1/yr) |
| `time_step` | 3 months | How much simulated time one step of this model covers. |
| `unemployment` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.0487 | The unemployment rate at the start; also the normal rate when `normal_unemployment` is 0, the start then a steady state. |
| `vacancy_rate` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0.023 | Vacancies as a share of positions at the start. |
| `wage_curve` <abbr title="Can be uncertain: give it a distribution">~</abbr> | -0.07 | ε: the elasticity of wages to the unemployment rate (wages relative to trend are (u ÷ u\*)^ε). |
| `wage_growth` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 0 | Wages' trend growth a year, when `wage_trend` isn't connected. (1/yr) |
| `wage_lag` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1 | Mean lag of wages behind the wage curve (0: none). (years) |
| `working_age` <abbr title="Can be uncertain: give it a distribution">~</abbr> | 1000000 | People aged 15 and over when `working_age` isn't connected. (people) |

Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.
