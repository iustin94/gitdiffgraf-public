---
title: "Features"
description: "Every feature of GitDiffGraph: a change or a whole revision as a graph, choosing what is compared, reading the graph, opening diffs, searching, staging and letting an agent explain the change."
weight: 3
---

**Two graphs**

- **Diff** draws a change: the types it added, removed and modified, and the dependencies between them.
- **Architecture** draws one whole revision: every type and dependency of the solution, with no change marked.
- **Pull request** draws the Diff graph of an open pull request, with its review on it (Pull requests, below).
- Three buttons at the start of the graph's header switch between them. Architecture keeps settings of its own; Diff
  and Pull request share theirs.

**Choosing what is compared**

- In **Diff**, two selectors in the header, `base:` and `compare:`. They start as the last commit and the uncommitted
  changes.
- `compare:` takes a branch or a recent commit, and a tag or a commit hash under **Other revision…**: the graph draws
  what it added since it left the base, the way a pull request shows it.
- `base:` takes the same, or the last commit. With the uncommitted changes compared, the graph draws everything your
  branch holds since it left the base, committed or not.
- In **Architecture**, one `revision:` selector, the last commit by default.
- Each selector lists branches and commits with their dates, newest first or by name, and searches by name, subject
  or date.
- A comparison is drawn over its base's architecture: choosing another one keeps the graph drawn and your view where
  it is while Rider analyses.

**The graph**

- One node per C# type: class, record, struct, interface, enum, delegate.
- A changed type is filled in its status colour: added, removed or modified. An unchanged neighbour has a dashed
  outline.
- One line per dependency, read by Roslyn: `inherits`, `implements`, `holds`, `signature`, `creates`, `calls`, `uses`.
- A line's colour shows whether the change added, removed, modified or kept it, and so does the shape it ends in: a
  triangle for added, a square for removed, a diamond for modified. Changed lines are drawn bolder.
- Laid out in layers by dependency: a type comes before the types it depends on, so every dependency reads in one
  direction and the types that depend on nothing else form the last layer. **Direction** lays the layers top to bottom
  or left to right.
- Every line runs in its own lane from end to end, and no line crosses a type.

**Projects and namespaces**

- Each project and each namespace is a box around its types; a namespace sits inside its parent namespace, or side by
  side under **Nesting**.
- A project box is filled in a colour of its own, so it reads apart from the grey namespace boxes.
- A box is drawn closed, one mark with its name, and opens as you zoom in, once it fills enough of the view and the
  names and lines inside it read. The **Level** slider shows how deep the boxes are open; dragging it opens deeper
  boxes, each once you are zoomed in far enough for it to read.
- Double-click a box to fit it in the view and hold it open as you zoom out; **Fit** releases it.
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

- Names keep one colour and read at 4.5:1 or more on every fill; each coloured closed box is outlined in the text
  colour.
- **Colours** chooses the IDE theme or the GitDiffGraph colours. Under the IDE theme, Settings warns when your theme's
  names read under 4.5:1 on a Colour by colour.

**Reviewing**

- Double-click a type to open Rider's diff of its files: the Commit view's diff for the uncommitted change, the diff
  between the two sides otherwise.
- Click a type to select it and highlight its whole chain: everything it depends on and everything that depends on
  it. The chain's lines are drawn wider and the rest recedes.
- Click a dependency to select it: its two types are highlighted and a card shows its kinds and the lines that create
  it. Double-click it to open those lines.
- Click a box to select it.
- Drag over the background to draw a rectangle: every type and box wholly inside it is selected together.
- A legend in the corner explains the nodes, the lines, the selection, the kinds of dependency, the colours and the
  staging; it can be minimized, or hidden under Settings.
- Select files in the Commit view to highlight their types in the graph.
- Hover a type for its namespace, status, files and stage; hover a line for its kinds, status and stage. A hovered
  type or box is magnified until its name reads, and a hovered line is drawn wider.

**Pull requests**

- **Pull request** lists the open pull requests of the repository's GitHub remote. Pick one and the graph draws what
  it changes, from where it left its base to its head.

  {{< themed-picture src="images/features/17-pull-request.jpg" alt="A pull request on the graph: its description, reviewers and conversation on the left, its commits beside them, its review threads on the right" >}}

- A panel reads the pull request: its description, its reviewers with each one's latest review and its conversation
  by time. The header names its state, its review decision and whether it is ready to merge.
- Review threads sit on the graph. A type, or a dependency, carries a badge with the number of its open threads;
  opening a thread focuses the graph on what it was written on.

  {{< themed-picture src="images/features/18-review-thread.jpg" alt="A review thread opened beside the graph, focused on the type it was written on, which carries the thread's badge" >}}

  {{< themed-picture src="images/features/19-thread-on-a-dependency.jpg" alt="A review thread on a dependency: the line between its two types carries the thread's badge" >}}

- A resolved or an outdated thread is listed closed and named so. A thread on a file with no type on the graph is
  listed as "Not on the graph".
- The commits are listed with the reviews made on each. Click one to select what it changed.

  {{< themed-picture src="images/features/20-commit-by-commit.jpg" alt="A commit of the pull request chosen: its changed types and dependencies listed under it and selected on the graph" >}}

- **Since your last review** selects what the commits after your latest review changed.

  {{< themed-picture src="images/features/21-since-your-last-review.jpg" alt="Since your last review chosen in the commits: the types changed after the reviewer's latest review selected on the graph" >}}

- A changed type tells in its tip whether you viewed its files on GitHub. The annotations of the checks are listed
  after the threads, failures first.
- Notes work on a pull request, kept per pull request, and are never sent to GitHub.
- GitDiffGraph only reads from GitHub: every entry links to the place on GitHub where you reply, resolve, review
  and merge.

**While the analysis runs**

- While a change is analysed, the canvas first shows its shape, read from the code's syntax: projects, namespaces and
  types, the changed types in their colours. The lines are drawn when the analysis ends.
- A loading bar tells what is being read, how far it is and how long is left.

  {{< themed-picture src="images/features/22-analysis-progress.jpg" alt="The loading bar over the canvas: reading the code after the change, 212 of 361 files, about 10 s left" >}}

**Staging**

- Right-click a type or a dependency → **Stage** / **Unstage**.
- Staging shows for the uncommitted changes since the last commit.
- A staged type or dependency carries a filled badge, a partly staged one an outlined badge, an unstaged one none, a conflicted one a cross.

**Agents**

- An AI agent connected to Rider's MCP server, such as Claude Code, reads the graph, moves the view to the types and
  dependencies it names and pins notes on them to explain the change.
- The agent opens the GitDiffGraph window itself; its tools answer only while the window is open.
- You write notes too: **Add a note** on a selected type or dependency, or on a file or the lines you pick in the
  diff beside the graph. Every note can be edited or removed.
- A note is a numbered badge on what it is pinned on; the notes are listed in a panel beside the graph, shown or
  hidden by the **Notes** button and widened by dragging its edge. Click a badge to open its notes, or open a note to
  move the view to it.
- Notes are kept per change, a pull request's per pull request, in the project's `.idea/gitdiffgraph/annotations/`,
  and turn outdated, as a pull request comment does, only when the code they are pinned on changes.
- Setup and the tools: [Agents and MCP](../agents/).

**Finding your way**

- Find a type by name; types and lines that do not match recede. A type's exact name opens the boxes on its path.
- Pan and zoom. Names grow and shrink with their boxes and are never hidden; a box opens once the names inside it
  read.
- A minimap in the corner shows the whole graph with the part in view framed; press or drag it to move the view.
- **Fit** shows the whole graph. A changed setting or a resized window keeps your view where it was.

**Settings**

- **Data**: which statuses, kinds of dependency, tests and types outside the solution's namespaces are drawn, whether
  types show their change counts, and what a selection emphasises.
- **Structure**: group by project and by namespace, which boxes are drawn and which start collapsed, the nesting, and
  how the types are placed: from the shown types or all of them, top to bottom or left to right.
- **Display**: the line style, routing and bundling; how the kinds of type are told apart; text size, type size and
  line width; the colours, your Rider theme's or GitDiffGraph's with a **Palette** choice between Paul Tol light and
  Paul Tol pale, and **Colour by** in Architecture; how much of the view a box fills before it opens; and the legend.

**In Rider**

- The **GitDiffGraph** tool window, opened with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd>.
- Updates by itself as files change; **Refresh** restarts the analysis.
- Follows Rider's theme, light or dark, and its font sizes.
- Runs locally with the bundled analyser and your .NET 10 SDK. Nothing is uploaded.
