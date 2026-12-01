---
title: "Features"
description: "Every feature of GitDiffGraph: a change or a whole revision as a graph, choosing what is compared, reading the graph, opening diffs, searching, staging and letting an agent explain the change."
weight: 3
---

**Two graphs**

- **Diff** draws a change: the types it added, removed and modified, and the dependencies between them.
- **Architecture** draws one whole revision: every type and dependency of the solution, with no change marked.
- Two buttons at the start of the graph's header switch between them. Each keeps its own settings.

**Choosing what is compared**

- In **Diff**, two selectors in the header, `base:` and `compare:`. They start as the last commit and the uncommitted
  changes.
- `compare:` takes a branch, a recent commit, a tag or a commit hash: the graph draws what it added since it left the
  base, the way a pull request shows it.
- `base:` takes the same, or the last commit. With the uncommitted changes compared, the graph draws everything your
  branch holds since it left the base, committed or not.
- In **Architecture**, one `revision:` selector, the last commit by default.
- Each selector lists branches and commits with their dates, newest first, and searches by name or date.
- A comparison is drawn over its base's architecture: choosing another one keeps the graph drawn and your view where
  it is while Rider analyses.

**The graph**

- One node per C# type: class, record, struct, interface, enum, delegate.
- A changed type is filled in its status colour: added, removed or modified. An unchanged neighbour has a dashed
  outline.
- One line per dependency, read by Roslyn: `inherits`, `implements`, `holds`, `signature`, `creates`, `calls`, `uses`.
- A line's colour shows whether the change added, removed, modified or kept it, and so does the shape it ends in: a
  triangle for added, a square for removed, a diamond for modified. Changed lines are drawn bolder.
- Laid out in layers, left to right: a type sits to the left of the types it depends on, so the types that depend on
  nothing else sit at the right. **Direction** turns it top to bottom.
- Every line runs in its own lane from end to end, and no line crosses a type.

**Projects and namespaces**

- Each project and each namespace is a box around its types; a namespace sits inside its parent namespace, or side by
  side under **Nesting**.
- A project box is filled in a colour of its own, so it reads apart from the grey namespace boxes.
- A box is drawn closed, one mark with its name, and opens as you zoom in, once the lines inside it are drawn wide
  enough to read. The **Level** slider shows how deep the boxes are open; dragging it opens deeper boxes, each once you
  are zoomed in far enough for its lines to read.
- Between two boxes there is one line per status. Open the boxes and it splits into the lines between their types.
- A box holding a change is drawn solid, so a change is found before any box is opened.
- In **Architecture**, a type's own lines are drawn when you select it.

**Colours**

- In **Architecture**, **Colour by** fills boxes and types by architectural layer or by project.
- Settings, Display, **Palette** chooses between two of Paul Tol's published colour schemes, both made to be told
  apart in normal and colour-blind vision: **Paul Tol light**, the default, and **Paul Tol pale**, softer and less
  distinct. Colour by layer steps through his iridescent scheme.

  {{< themed-picture src="images/features/12-tol-light.jpg" alt="The architecture of eShopOnWeb coloured by project in Paul Tol light" >}}

- One palette serves every reader: the pictures below are Paul Tol light as protanopic, deuteranopic and tritanopic
  readers see it (Machado 2009 simulation).

  {{< themed-picture src="images/features/14-seen-protan.jpg" alt="Paul Tol light as a protanopic reader sees it" >}}

  {{< themed-picture src="images/features/15-seen-deutan.jpg" alt="Paul Tol light as a deuteranopic reader sees it" >}}

  {{< themed-picture src="images/features/16-seen-tritan.jpg" alt="Paul Tol light as a tritanopic reader sees it" >}}

- Names keep one colour and read at 4.5:1 or more on every fill; each coloured box is outlined in the text colour.
- **Colours** chooses the IDE theme or the GitDiffGraph colours. Under the IDE theme, Settings warns when your theme's
  names read under 4.5:1 on a Colour by colour.

**Reviewing**

- Double-click a type to open Rider's diff of its files: the Commit view's diff for the uncommitted change, the diff
  between the two sides otherwise.
- Click a type to select it and highlight its whole chain: everything it depends on and everything that depends on
  it. The chain's lines are drawn wider and the rest recedes.
- Double-click a dependency to see the lines that create it. A click selects it and highlights its two types.
- Click a box to select it; double-click it to zoom into it.
- Drag over the background to draw a rectangle: every type and box wholly inside it is selected together.
- A legend in the corner explains the nodes, the lines, the selection and the staging; it can be minimized.
- Select files in the Commit view to highlight their types in the graph.
- Hover a type for its namespace, status, files and stage; hover a line for its kinds, status and stage.

**Staging**

- Right-click a type or a dependency → **Stage** / **Unstage**.
- Staging shows for the uncommitted changes since the last commit.
- A staged type or dependency carries a filled badge, a partly staged one an outlined badge, an unstaged one none. A
  conflicted one carries a badge of its own.

**Agents**

- An AI agent connected to Rider's MCP server, such as Claude Code, reads the graph, moves the view to the types and
  dependencies it names and pins notes on them to explain the change.
- The agent opens the GitDiffGraph window itself. Nothing is analysed while the window is closed.
- A note is a numbered badge on its type or dependency; the notes are listed in a panel beside the graph, shown or
  hidden by the **Notes** button and widened by dragging its edge. Click a badge to open its notes, or open a note to
  move the view to it.
- Notes are kept per comparison in the project's `.idea/gitdiffgraph/notes/`, and turn outdated, as a pull request
  comment does, only when the code they are pinned on changes.
- Setup and the ten tools: [Agents and MCP](../agents/).

**Finding your way**

- Find a type by name; types and lines that do not match recede. A type's full name opens the boxes on its path.
- Pan and zoom. Names keep their size on screen at every zoom, and hide where they would be too small to read.
- A minimap in the corner shows the whole graph with the part in view framed; press or drag it to move the view.
- **Fit** shows the whole graph. A changed setting or a resized window keeps your view where it was.

**Settings**

- **Data**: which statuses, kinds of dependency, tests and types outside the solution's namespaces are drawn, and
  whether types show their change counts.
- **Structure**: group by project and by namespace, which boxes are drawn and which start collapsed, the nesting, and
  the layout's direction.
- **Display**: the line style, routing and bundling; text size, type size and line width; how much of the view a box
  fills before it opens; and how the kinds of type are told apart.
- **Colours**: your Rider theme's own colours, or the GitDiffGraph colours with a **Palette** choice between Paul Tol
  light and Paul Tol pale.

**In Rider**

- The **GitDiffGraph** tool window, opened with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd>.
- Updates by itself as files change; **Refresh** restarts the analysis.
- Follows Rider's theme, light or dark, and its font sizes.
- Runs locally with the bundled analyser and your .NET 10 SDK. Nothing is uploaded.
