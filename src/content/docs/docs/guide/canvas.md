---
title: "The canvas"
description: "Add, connect, arrange and group nodes on the canvas."
sidebar: {"order":2}
editUrl: false
---

| Action | How |
|---|---|
| Add a node | Click it in the Nodes list, drag it onto the canvas, or right-click empty space |
| Connect | Drag from an output (right side) to an input (left side). While dragging, ports that can't accept the wire are dimmed |
| Disconnect | Drag a wire off the input it ends at and drop it anywhere else; or right-click it |
| Feedback loop | Right-click a wire and tick **Delayed**: it then carries the previous step's value |
| Relays | Double-click a wire (or right-click it, **Add relay here**) to put a relay on it, and drag the relay to route the wire around things. Drag from a relay's small grip to wire on from it to another input: the wires share the stretch up to the relay, so one wire can fan out to several inputs. Select relays like nodes (click, Shift-click, box) and press Delete to take them out; the wires go straight on. Relays between nodes you move together move with them |
| Bundles | Right-click one of several wires from one node to another and choose **Bundle the n wires**: they're drawn as one cable with a sleeve and a count, fanning out at each end. Double-click the cable to add a relay to it; right-click it to unbundle. **Bundle all parallel wires** (right-click empty space) bundles every such pair at once |
| Select | Click; Shift-click to add; drag on empty space to select with a box; Ctrl+A for all |
| Move | Drag a node (or a group's title bar) |
| Pan and zoom | Scroll or drag with the middle or right button to pan; pinch or Ctrl+scroll to zoom; F fits everything |
| Rename | Double-click a node or group title |
| Duplicate, group, delete | Ctrl+D, Ctrl+G (Ctrl+Shift+G ungroups), Delete |
| Collapse a group | The chevron at the right of its title bar, or right-click it. It becomes one box with a port for each wire crossing its edge (wires from one source to several members share a port). Drag the box to move the group, wire from its outputs, double-click it to open it. Groups are saved collapsed or open |
| Templates | Right-click a group and choose **Save as template**: it appears under **Templates** at the top of the node list. Click or drag it to add a copy (a new group with fresh names; wire it up to the rest of the graph). Right-click a template to export it to a file or delete it; **Import template…** adds one from a file. Templates are kept between sessions |
| Undo, redo | Ctrl+Z, Ctrl+Shift+Z (or Ctrl+Y). Dragging a node or a value is one step |

Relays and bundles only change how wires are drawn: they're saved with the graph, but never change what it computes or reset a running simulation.

**Conversions.** A wire between fields on different layers, or between models with different time steps, is converted automatically, and shows a small tag near its input end, such as `mesh_blocks -> australia_1km · majority` or `1 mo -> 1 yr · mean`. Select the wire to see what it does and change it (see Inspector). Tags appear once the simulation has been set up.

Names too long for a node are cut short with "…": its title at the node's edge, a port's name at the node's middle when a port faces it across the row (at the far edge when none does). Hover a name cut short to see it in full (a port's with the rest of its tooltip).

Port shapes: squares are layers, circles are fields; hollow inputs are optional (they fall back to a constant or a parameter). Port colour shows the data type. Hover a port for its type and what happens when it isn't connected. A red outline means the node has a problem; the Problems tab lists them, and clicking one selects the node.
