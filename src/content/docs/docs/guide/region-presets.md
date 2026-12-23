---
title: Region presets
description: Where default values come from, and how to replace the ones that belong to another place.
---

Tax rules, building costs and how much water people use all depend on the place. A graph's **region preset** says which place its defaults should speak for.

## Choose a preset

With nothing selected, set **Region preset** in the inspector:

| Preset | What it means |
|---|---|
| `neutral` | No particular place. New graphs start here. |
| `au_vic` | Victoria, Australia. The built-in regional defaults are Victoria's or Australia's. |
| A `.ron` file | Your own region's values, kept beside the graph |

You can also set the graph's **Currency** and **Price year**.

:::caution
Choosing `neutral` doesn't remove regional defaults. It makes the app warn you about each one your graph still relies on, so you can replace it.
:::

## See where defaults come from

The inspector shows each parameter's origin. For a whole graph, use the command line:

```sh
pc defaults my-graph.ron
```

This lists every parameter left at its default, whose value it is and its source.

| Option | Shows |
|---|---|
| `--uncovered` | Only the regional defaults your preset doesn't cover |
| `--all` | Choices, switches and conversion settings too |

Some of the older models' defaults don't have a source recorded yet, and the list says which.

## Model somewhere else

1. Set the preset to `neutral` and choose your currency and price year.
2. Build the graph and connect your own data.
3. Run `pc defaults my-graph.ron --uncovered`.
4. Replace what it lists, starting with the ones that matter most to your question.
