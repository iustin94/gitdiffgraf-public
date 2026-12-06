---
title: "Getting started"
description: "Install GitDiffGraph from JetBrains Marketplace, open the graph in Rider and review a first change."
weight: 1
---

{{% steps %}}

### Check the requirements

- Rider 2026.3 or later.
- The **.NET 10 SDK** on the `PATH` Rider loads from your shell. The graph window says so when it is missing.
- A solution file named after the project (`<Name>.sln` or `<Name>.slnx`) in the project's root directory.

### Install

Settings → Plugins → Marketplace → **GitDiffGraph** → Install.

### Activate a license

Click the lock button (**Enter License**) in the tool window's toolbar, enter a license or start a trial on JetBrains
Marketplace, then click **Refresh**.

### Make a change

Edit C# files yourself or let your AI assistant do it. The graph shows everything that differs from `HEAD`.

### Open the graph

View → Tool Windows → GitDiffGraph, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd>. The first analysis
loads the solution and takes a moment; after that the graph follows your edits on its own.

### Read the change

Every dependency reads in one direction, layer by layer; the last layer holds the types that depend on nothing else
in the change. Zoom into a project or namespace box to open it. Click a type to highlight what it connects to, double-click it to open its diff, double-click a line to see the
lines that create that dependency.

### Stage what you reviewed

Right-click a type or a line → **Stage** / **Unstage**. A staged type or line carries a filled badge, a partly staged
one an outlined badge.

### Let an agent explain the change

Enable Rider's MCP server (Settings → Tools → MCP Server) and connect your agent to it. With the GitDiffGraph window
open, ask the agent to walk you through the change: it moves the view and pins numbered notes, listed beside the
graph. More in [Agents and MCP](../agents/).

### Cut the noise

Find a type by name in the header. Under **Settings**, Data: hide tests, pick the statuses and the kinds of dependency
to draw.

### See the whole solution

**Architecture**, at the start of the header, draws every type and dependency of one revision. **Diff** returns to
the change.

{{% /steps %}}

{{< callout type="info" >}}
  Graph looks stale or stuck? **Refresh** in the tool window's toolbar restarts the analyser and analyses the change
  again. Still wrong? [Open an issue](https://github.com/iustin94/gitdiffgraf-public/issues/new).
{{< /callout >}}
