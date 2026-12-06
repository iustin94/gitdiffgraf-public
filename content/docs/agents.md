---
title: "Agents and MCP"
description: "Connect an AI agent such as Claude Code to Rider's MCP server, and let it read the graph, move the view and pin notes to explain a change."
weight: 4
---

GitDiffGraph adds its tools to Rider's own MCP server. An AI agent connected to it, such as Claude Code, reads the
graph of the change, moves the view to the types and dependencies it is talking about, and pins notes on them. You
read the explanation where the change is drawn, next to the diff.

{{< themed-picture src="images/features/09-agent-notes.jpg" alt="The graph with an agent's numbered notes on its types and dependencies, and the notes panel beside it" >}}

## Connect an agent

{{% steps %}}

### Enable Rider's MCP server

Settings → Tools → MCP Server. Enable it and connect your agent; the page lists the clients Rider can configure for
you.

### Open the graph

The tools answer only while the GitDiffGraph window is open. The agent opens it with `gitdiffgraph_open_window`, or
you open it yourself; while it is closed, every other tool answers by pointing at that one.

### Ask for a walk-through

For example: *"Walk me through this change on the GitDiffGraph graph, starting where it begins."* The agent reads the
graph, focuses the view on what it explains, and pins a note on each step.

{{% /steps %}}

## What the agent can do

| Tool | What it does |
|---|---|
| `gitdiffgraph_open_window` | Opens the GitDiffGraph window, as your own action does |
| `gitdiffgraph_get_graph` | Returns every type the graph holds (name, namespace, kind, project, status, layer, files) and every dependency between them (kinds, status) |
| `gitdiffgraph_get_view` | Returns what the window shows: the comparison, the selection, the search, the filters, the collapsed boxes, the shown types and dependencies, the viewport |
| `gitdiffgraph_focus` | Pans and zooms to fit the named types and dependencies |
| `gitdiffgraph_reset_view` | Fits the whole graph |
| `gitdiffgraph_pin_note_on_type` | Pins a note on a type |
| `gitdiffgraph_pin_note_on_dependency` | Pins a note on a dependency |
| `gitdiffgraph_pin_note_on_file` | Pins a note on a file, followed through renames |
| `gitdiffgraph_pin_note_on_lines` | Pins a note on lines of a file, on the old or the new side |
| `gitdiffgraph_list_annotations` | Lists the notes of the shown change, each with its author, what it is pinned on and whether it is outdated |
| `gitdiffgraph_edit_note` | Changes a note's text, keeping its author and place |
| `gitdiffgraph_remove_annotation` | Removes one note |
| `gitdiffgraph_clear_notes` | Removes every note of the shown change |

`gitdiffgraph_focus` refuses a type or a dependency the graph does not hold, the filters hide or a collapsed box
covers, with the reason, so the agent does not point at what you cannot see. A note is refused only on what the graph
does not hold; a note on something hidden is listed with why it is not shown.

## Notes

- A note is pinned on a type, a dependency, a file or lines of a file, and is a numbered badge on what it is pinned
  on. The notes are listed, in order, in a panel beside the graph, shown or hidden by the **Notes** button in the
  header and widened by dragging its edge.
- You write notes beside the agent's: **Add a note** on a selected type or dependency, or on a file or the lines you
  pick in the diff beside the graph. Each note names its author and can be edited or removed.
- Each note is headed by what it is pinned on and opens to its text. Click a badge to open its notes; open a note to
  move the view to what it is pinned on.
- Notes are kept per change, a pull request's per pull request, in the project's `.idea/gitdiffgraph/annotations/`.
  They survive closing Rider.
- A note turns outdated, as a pull request comment does, only when the code it is pinned on changes or leaves the
  graph; a change elsewhere, or code that only moved, keeps it current. An outdated note is listed greyed, marked
  Outdated, without a badge. A note on something the filters hide or a closed box covers is listed with that reason
  too; no note is dropped.

## Limits

- The tools work on the project in focus, and only while its GitDiffGraph window is open.
- The plugin uploads nothing. The agent you connect reads the graph through the tools, and may send what it reads to
  its own provider, as it does with your code.
- A licence is needed, as for the rest of the plugin.
