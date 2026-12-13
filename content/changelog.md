---
title: "Changelog"
description: "What changed in each release of GitDiffGraph for Rider."
---

## 2026.3.7

**Fixes**

- The plugin is listed on JetBrains Marketplace for Rider only again. 2026.3.6 was listed for every JetBrains IDE,
  though it is made for Rider.

## 2026.3.6

Needs Rider 2026.3: the pull request mode reads GitHub through the GitHub plugin of that version.

**Pull request mode**

- A third mode stands beside Architecture and Diff: **Pull request**. Pick an open pull request of the repository's
  GitHub remote, and the graph draws what it changes, from where it left its base to its head.
- Review threads sit on the graph. A type carries a badge with the number of its open threads, and the threads are
  listed beside the code with their author and replies. Opening a thread focuses the graph on its type.
- GitHub decides a thread's state: a resolved or an outdated thread is listed closed and named so, an outdated one with
  the lines it was written on. A thread on a file with no type on the graph is listed as "Not on the graph".
- A panel on the left reads the pull request: its description, drawn from its Markdown, its reviewers with each one's
  latest review, and its conversation by time. The top bar names its state, its review decision and whether it is
  ready to merge.
- A link to a file in the description opens the file in the editor and focuses the graph on the type at its lines.
- The pull request's commits are listed, each with the reviews made on it. **Since your last review** focuses the
  graph on what the later commits changed.
- A changed type tells in its tip whether you have viewed its files on GitHub, and the pull request counts how many
  changed types are viewed.
- The annotations of the pull request's checks are listed after the threads, failures first, each on its lines.
- Notes work on a pull request: write one on a type, a dependency, a file or the lines you pick in the code pane. Notes
  are kept per pull request. A note on lines follows its lines when the pull request is pushed to, and is listed as
  outdated once those lines change. An agent writes them through the same MCP tools.
- GitDiffGraph only reads from GitHub. The pull request, each conversation entry and each thread comment carry a link
  to GitHub, where you reply, resolve, review and merge.
- With several GitHub accounts signed in to the remote's server, the project's default account is used; with no default
  among them, the panel asks which account reads the repository.
- When GitHub refuses the repository, the panel says why and offers the remedy: signing in again, or opening the page
  where an organization grants the JetBrains app its access.
- `diffgraph browse` offers the mode too, reading GitHub through `gh`.

**While the analysis runs**

- On a solution analysed for the first time, the canvas shows the solution's shape within seconds: its projects,
  namespaces and types, the changed types in their colours. The lines are drawn when the analysis ends.
- The indicator is a loading bar with what is being read beneath it, how far it is and how long is left, for example
  "Reading the code before the change (1 of 2): 1240 of 5432 files, about 40 s left".

**Faster**

- A change compared against a base already analysed reads that base from the cache: on a solution of 36 projects, a
  second branch against the same main draws in 56 s where it took 90 s.
- Every comparison compares and draws its base faster, about 3 s less on that solution.

**Boxes**

- Every box carries a **+** / **−** button at its top-right. **+** opens a closed box and **−** closes an open one, and
  the box keeps that state at every zoom: zooming out no longer closes a box you opened.
- A box you opened or closed this way offers **Let the zoom open and close this box** in its right-click menu, which
  gives it back to the zoom.
- Beside it, a button shows the box alone in the view, as a double-click on it does.
- A closed box shows how many types it holds and the outlines of the boxes inside it, so the overview tells what each
  box contains before you open it.
- On an open box the buttons shrink with the box as you zoom out, instead of disappearing.
- The whereabouts at the top of the graph start with **Whole graph**, which shows the whole graph again.

**Fixes**

- The analyser leaves no process behind: the build workers `dotnet restore` starts end with it, and the analyser ends
  when the IDE that started it is gone.
- A `dotnet restore` that never ends is stopped after 30 minutes and named, instead of leaving the analysis waiting.
- A `dotnet restore` under .NET SDK 11 no longer hangs the analysis.
- A conflicted type or dependency carries a cross, where it carried a filled badge that read as staged.
- Hiding the GitDiffGraph window ends its page and its analysis; showing it again brings them back.
- `diffgraph browse` stops on SIGTERM, as it does on Ctrl-C.
- The analyser's answers are read on a thread of the plugin's own, so an analysis no longer waits out its time limit
  while the IDE's shared threads are busy.

## 2026.3.5

**Reading the graph**

- Every dependency is drawn by default, calls and mentions in method bodies included, so lines no longer go missing
  between types that only call each other. `diffgraph --edges structural` leaves them out.
- A hovered type, box or line is drawn magnified, as under a lens: its name reaches a readable size, and a line is
  drawn twice as wide.
- A name too small to read at the zoom is drawn at its size instead of hidden.
- Boxes are spaced from the size of the names in them, so types no longer stand in wide empty padding.
- A double-click on a box fits it to the view, and the box stays open as you zoom out.
- A box inside another is bordered at 3:1 or more against both its own fill and its parent's, so nested boxes read as
  areas inside their parent.
- A project's label is its name alone: the " · top" marking and its legend row are gone.

**While the analysis runs**

- The tool window shows its top bar and revision pickers as soon as it opens. While an analysis runs, only the canvas
  carries the indicator.
- The indicator reads the step underway and its count, for example "Analysing the changes — building the graph: 120 of
  540 documents".
- The tool window icon is grey, like the IDE's other tool windows, at the New UI's sizes.

**Logs for bug reports**

- **Help, Collect GitDiffGraph Logs** writes one zip of the open repository's analyser logs, GitDiffGraph's lines from
  the IDE's log and the versions of the plugin, the IDE and the system, then shows it in your file manager. Nothing is
  sent: read it, then attach it to your bug report.
- Every analyser run writes a log file, each line with its time and a failure with its full trace. The last 20 runs of
  a repository are kept; `diffgraph logs-folder` prints where.

**Fixes**

- `diffgraph browse` no longer fails with "Address already in use" when another program takes its port as it starts.

## 2026.3.4

**Fixes**

- The graph draws again for a solution whose arrangement an earlier version kept. 2026.3.3 refused that arrangement
  and showed "The kept places cannot be read" instead of the graph. The types and boxes you moved yourself keep their
  places; the rest is laid out anew.

## 2026.3.3

**Colours made for colour-blind readers**

The Colour by palettes of 2026.3.1 were not published palettes: a script had searched for them, and on most of their
colours the page's text fell short of the 4.5:1 contrast WCAG asks of text. They are replaced by Paul Tol's colour
schemes (SRON, *Colour Schemes*, issue 3.2), published and used for colour-blind readers, taken as he gives them.

- Settings, Display, **Palette** replaces **Vision**. It offers **Paul Tol light**, the default, and **Paul Tol
  pale**. Each scheme is made to be told apart in normal and colour-blind vision alike, so one palette serves every
  reader and the Protan, Deutan, Tritan and Astigmatism palettes are retired.

  {{< themed-picture src="images/features/12-tol-light.jpg" alt="The architecture of eShopOnWeb coloured by project in Paul Tol light" >}}

  {{< themed-picture src="images/features/13-tol-pale.jpg" alt="The same architecture in Paul Tol pale" >}}

- **Colour by layer** steps through Tol's iridescent scheme: the bottom layer takes the colour nearest the page, the
  top layer the one furthest from it.
- The same Paul Tol light graph as protanopic, deuteranopic and tritanopic readers see it (Machado 2009 simulation):
  every project keeps a colour of its own.

  {{< themed-picture src="images/features/14-seen-protan.jpg" alt="Paul Tol light as a protanopic reader sees it" >}}

  {{< themed-picture src="images/features/15-seen-deutan.jpg" alt="Paul Tol light as a deuteranopic reader sees it" >}}

  {{< themed-picture src="images/features/16-seen-tritan.jpg" alt="Paul Tol light as a tritanopic reader sees it" >}}

**Names you can read**

- Text keeps one colour: the fills are chosen to read under it, never the text recoloured per fill. Names on coloured
  boxes are dark in both themes, as Tol designs his schemes, and read at 4.5:1 or more on every colour.
- A coloured box is outlined in the page's text colour, so it stands apart from the page however light its fill.
- Every name in the graph, of a type, a box or a closed box, is drawn bold.
- With **IDE theme** colours, Settings warns when your theme draws names under 4.5:1 on a Colour by colour, and
  offers the GitDiffGraph colours, made to read on all of them.

**Fixes**

- An open project box, and its mark on the minimap, take their Colour by colour instead of the plain project colour.

## 2026.3.2

**Boxes and types**

- A type is sized by the weight of its changes: the more lines it changes, the larger it is drawn, and a box is sized
  by the changes beneath it. Types of one weight are drawn at one width and one height.
- A type's name is cut into lines at the words of its naming convention, so long names wrap where they read.
- A box fits its contents: a box of boxes is given the room its children take, so nested boxes no longer shrink at
  every level, and a closed box grows only as far as the line heads landing on it need.
- Every item of an open box can be named: a box opens once it fills its share of the view, the names of everything
  in it read, and its lines read. A double-click on a box zooms to where it opens, with every name inside it shown.
- The halo behind names is half as thick.

**Fixes**

- A single type among boxes is drawn in its own box.
- A selected box keeps the lines its covered types carry.
- A line no longer repeats the step or port it lands on at a box border, which stopped the drawing of some openings.
- The analysis worker is launched through the host that runs the analyser.

## 2026.3.1

2026.3.0 was tagged but never reached JetBrains Marketplace: its stable upload went to no channel. 2026.3.1 is that
release, published.

**The architecture of a revision**

- The header's **Architecture** button draws every type and dependency of one revision, chosen in its revision
  picker, the last commit by default; **Diff** returns to the comparison. Each keeps its own settings.
- Each project and namespace is drawn closed, one mark with its name, and opens as you zoom in: a box opens once it
  fills the share of the view set under Settings, Display, Sensitivities, **Open a box when it fills**, and never
  before the lines inside it are drawn wide enough to read. A double-click on a box zooms in that far. The **Level**
  slider shows how deep the boxes are open; dragging it opens deeper boxes, each once you are zoomed in far enough for
  its lines to read.
- **Colour by** colours the boxes and types by the project's architectural layer (the default), by project, or not at
  all. A project no other project depends on reads "top" after its name.
- With the GitDiffGraph colours, **Vision** offers palettes for Typical, Protan, Deutan, Tritan or Astigmatic vision,
  each checked for contrast.
- A type's own lines are drawn only for the selected type and the types related to it; until then, only the lines
  between boxes are drawn.

**Comparing**

- A comparison is drawn over its base's architecture, in place: choosing another comparison keeps the base drawn while
  Rider analyses, keeps your view, and never reloads the page.
- The change stands out: changed types are filled in their status colour, changed lines are drawn bolder, and a box
  holding a change is drawn solid. A box keeps its cover until you zoom into it or click it.
- Every changed line inside the boxes you open is drawn; a changed line leaving a closed box is carried by that box's
  line.
- The page opens on the change in view, at the zoom where its names can be read, rather than always on the whole
  graph.

**Boxes**

- Every type has its place at every zoom, clustered in its namespace's box. A box is sized by how many types it holds,
  so no box overwhelms the view and none shrinks to a dot.
- Only the boxes in view are laid out and drawn. A box's contents are laid out the first time it opens and kept, so
  opening it again is instant. Large solutions open on their top level in about a second.
- A box fades in and out over half a second as it opens and closes.
- Hovering a box emphasises it. A click selects a box, a double-click zooms to it.
- Namespaces are drawn inside their parent namespace or side by side (**Nesting**). A nested box is named by the last
  part of its namespace; the full name is in its tip.
- A namespace holding a single type, and the only root namespace, draw no box; the same holds for projects. Each can be
  turned back on under Settings, Structure.
- Projects are shown by default. A project box is filled in the theme's metadata colour, so it reads apart from the
  grey namespace boxes. A project box holds the namespace boxes of its types.
- Box names are drawn inside the bottom of their box, in the text colour, with no plate. A name keeps its size on
  screen at every zoom and hides once it is too small to read.
- Boxes and type outlines share one corner radius.
- Collapsing a namespace closes its cover and moves no type.

**Lines**

- Every line runs in its own lane from end to end; lines into one type may join after their last bend.
- Between two boxes there is one line per status, and lines of different statuses are never merged.
- **Bundling** joins the changed and selected lines between two boxes on one lane (the default on the architecture)
  or splits them onto lanes of their own (the default on a comparison). The choice is kept for each.
- A line leaves its type or box where its route runs, so fewer lines bend or cross where they leave a box; where no
  route avoids a crossing, a line crosses rather than go a long way round.
- Lines end in filled shapes: added a triangle, removed a square, modified a diamond, unchanged a triangle in its own
  colour. A box line carried on by a deeper line inside the opened box has no head of its own.
- Every line, type outline and arrowhead runs over a casing in the page colour, so it reads over a box; where two lines
  cross, the upper one's casing cuts the lower. Lines run beneath types and box borders.
- Line bends are rounded like box corners.
- Every type and box keeps a padding no line enters, so arrowheads never overlap an outline.
- **Routing** routes lines over a grid or over a visibility graph.
- The layout no longer depends on the window: resizing it rearranges nothing.

**Colours**

- **Colours** chooses between **IDE theme**, Rider's own colours as they are, and **GitDiffGraph**, the plugin's
  palette. A theme lacking a colour is named, and only GitDiffGraph is offered.
- An added line and an added type share one colour, as do removed and modified ones; the legend uses the same.
- A changed type has no border of its own; only a selection outlines it, in the text colour.
- Every type name is drawn in the text colour on a halo of the page colour, readable on any fill.
- What a selection or a search sets aside is drawn in one receded colour, never faded.
- A staged type or dependency carries a filled badge, a partly staged one an outlined badge; its colour stays its
  status colour. The 2026.2.0 opacities are gone.

**Settings**

- The settings are three tabs: Data (what is shown), Structure (how it is grouped and laid out) and Display (how it
  looks), one setting per row with its explanation in a tip.
- One **Statuses** checklist decides which types and which lines are drawn.
- New: **Text size**, **Type size** and **Line width**; **Direction** (Top to bottom or Left to right); **Place types
  by** (Only the shown types, the default, or All types); **Start collapsed**; **Emphasis**; **Type differentiators**;
  and filters for **Outside namespaces** and **Change counts**.
- Settings, Structure, **Unrelated to the change** is gone: every type a comparison draws is related to it.

**View**

- A minimap shows the whole graph with the part in view framed; press or drag it to move the view.
- Searching a type's full name opens the boxes on its path.
- Changing a setting or resizing the window keeps your zoom and the type you were looking at in place.
- All text uses Rider's UI font sizes.

**Graph**

- Drag over the background to draw a rectangle: every type and box wholly inside it is picked, and the legend counts
  what is picked. A click on the background clears the pick.
- Picked types and boxes are highlighted together: each keeps the selection's border, and the chains of every picked
  type, and of every type in a picked box, stay lit.
- The legend has its own minimize button; minimized, it keeps only its head, and the choice is remembered.
- On a comparison the legend names lines by their status alone; on the architecture it adds that a line points at
  what is depended on.
- Selecting a type, a dependency or files in the Commit view, or opening or closing the side pane, leaves the view
  where it is; it zoomed to the selection. **Fit** still fits the whole graph.

**Agents' notes**

- An agent opens the GitDiffGraph window through the MCP tool `gitdiffgraph_open_window`; while the window is closed,
  the other tools point to it. Nothing is analysed while the window is closed.
- An agent moving the view to a type inside a closed box opens the boxes on its path.
- The notes panel is shown or hidden by the Notes button in the header and widened by dragging its edge. Each note is
  headed by what it is pinned on and opens to its text, as a pull request's review thread. Click a badge to open its
  notes, or open a note to move the view to it.
- As a pull request comment, a note turns outdated only when the code it is pinned on changes or leaves the graph; a
  change elsewhere, or code that only moved, keeps it current. An outdated note is listed greyed, marked Outdated,
  without a badge. Notes were marked stale whenever an analysis drew a different graph.

**Speed and memory**

- The layout runs in the plugin's own compiled engine instead of ELK.
- Each revision is analysed in a process of its own, and a comparison analyses its base once: peak memory on a large
  solution falls from 6.9 GB to 3.0 GB.
- A redraw sends and draws only what the view shows, and zooming no longer stutters.

**Fixes**

- Show Git diff on uncommitted changes opens on the first page with changed lines. A new file Rider staged while
  still empty opened on its empty staged page; that page stays one arrow back.
- The Marketplace lists the plugin for Rider only; it was listed for every IntelliJ-based IDE.
- A change that only adds files to a project marks only the new types as added; every type of that project was marked
  added.
- A diff holding the text "diff --git", a file turned into a symlink, or an external diff tool in the git config no
  longer fails the analysis.
- A colour scheme missing a file-status colour is named; changed lines were drawn like unchanged ones.
- The top bar wraps onto a second line instead of making the page scroll sideways.
- The panel writes what it does, and why a comparison could not be shown, to Rider's log.

## 2026.2.0

**Agents explain the change**

- An AI agent connected to Rider's MCP server, such as Claude Code, can read the graph, move the view to the types
  and dependencies it names, and pin notes on them to explain the change.
- It works only while the GitDiffGraph window is open, and only on the project in focus.
- A note is a numbered badge on its type or dependency; the notes' texts are listed in a panel beside the graph,
  which can be collapsed. Click a badge to find its note, or a note to move the view to it.
- Notes are kept per comparison in the project's `.idea/gitdiffgraph/notes/`. When an analysis draws a different
  graph, the notes are marked stale and listed greyed with the reason.

**Staging**

- A type's or a dependency's stage shows by its opacity: staged is faded, partly staged half faded, unstaged as
  before. The blue stage circles are gone.
- A conflicted type or dependency keeps its red circle.
- The legend's Staging section shows the three opacities and the conflict circle.

**Fixes**

- The graph follows Rider's theme, light or dark, and switches with it; it followed the system's colour scheme, so
  a light Rider could show a dark graph.
- A dependency's side pane shows its changes as a type's side pane does: only the hunks that hold the dependency's
  lines, with added and removed lines marked and the dependency's own lines outlined; it showed every overlapping
  hunk's whole before and after text side by side.

## 2026.1.0

**Choose what is compared**

- Two selectors in the graph's header, `base:` and `compare:`, as on a pull request page. They take the place of the
  title, and start as the last commit and the uncommitted changes, which is the graph as before.
- `compare:` takes a branch, a recent commit, a tag or a commit hash: the graph draws what it added since it left the
  base, the way a pull request shows it. Use it to review a teammate's branch, or two commits of your own.
- `base:` takes the same, or the last commit. With the uncommitted changes compared, it draws everything your
  branch holds since it left the base, committed or not.
- A double-click on a type opens Rider's diff of its files between the two sides.
- Staging shows only for the uncommitted changes since the last commit.

**Selecting and opening**

- A click on a type or a line now only selects it. A double-click opens the diff, or the lines behind a dependency.
  Before, every click opened the diff.
- Selecting a type highlights its whole chain: everything it depends on and everything that depends on it, however
  many steps away.
- Small arrows along the highlighted lines point at what is depended on, so the direction reads anywhere along a line.
- A right-click on a type or a dependency offers **Show Git diff**, what a double-click does in Rider, and
  **Open side pane**, what a double-click does in a browser. The stage moves follow under a line.

**Side pane**

- The side pane shows what a type depends on, what depends on it, and its changes. The Members and Whole file tabs
  are gone.
- Added and removed lines carry a green or red stripe and a stronger tint, readable in the dark theme.
- What a type depends on, and what depends on it, list one type per row.

**Legend**

- The key in the corner is now a legend in four sections, one entry per line: nodes, lines, selection and staging.
- It explains the line colours, which the key did not: added, removed and unchanged dependencies.
- Fit, and the zoom to a selection, place the graph beside the legend instead of under it.
- **Settings → Legend** hides it.

**Fixes**

- An unchanged dependency shows its own line when opened, not a nearby change.
- A selected type stays selected when Rider selects its files in the Commit view.
- A failed `dotnet restore` says what dotnet reported instead of an empty reason.
- A dependency on both sides whose own lines changed is drawn amber as modified, and stays with **Changed only**.
  Before, it was grey and hidden.
- A double-click on a type declared in several files, such as a partial class, opens Rider's diff of its changed
  files. Before, Rider answered that it had no change to show.
- Staging no longer moves the graph to another type: the graph follows the selections you make in the Commit view,
  not the ones Rider makes after staging.

## 0.13.0

**Header and settings**

- The header is one row: the title, a centred search, and **Fit**, **Re-layout** and **Settings**.
- Every display choice sits in the **Settings** panel, grouped as Types, Dependencies, Boxes and Drawing.
- The colour and stage key sits in the corner of the graph.

**Highlighting**

- Added, removed and modified types and lines use calmer colours by default.
- Selecting a type lights its chain in strong colours, with bold names and thicker lines, and dims the rest.
- Hovering a type or a line shows it in the same strong colours.
- Searching dims the lines that touch no matching type.

**Boxes**

- Long namespace and project names are shortened to fit their box, e.g. `…ApplicationCore.Services`.
- Hovering a box's label shows its full name.

**Fixes**

- Zooming and panning in Rider no longer leave parts of the old picture on screen.
- Hovering or clicking right on a line, not just beside it, picks the line.
- Curved lines draw again on graphs with project or namespace boxes, instead of an error.
- An error notice in the graph has a close button.

## 0.12.1

**Graph**

- Types show only their name. Their kind, namespace and project stay in the pane a click on the type opens.

**Fixes**

- A refresh with no file changed since the last graph shows that graph at once instead of analysing again, so opening
  a solution no longer analyses the change twice.
- A failure in the graph page's script shows in the tool window instead of an empty graph.

## 0.12.0

**Layout**

- A new layout draws the whole graph in one pass, with few crossing lines, and routes every line around types and
  boxes. The previous layout stays one click away in the header.
- Project and namespace boxes, nested, each switched on or off in the header.
- A line style choice: orthogonal, straight or curved.
- Selecting a type, a dependency line or files in the Commit view zooms the graph to what is highlighted.
- Types and boxes are no longer dragged by hand: the layout places everything, so the lines always stay routed.

**Staging**

- The graph always shows the whole working tree, with a stage badge on every type and line; the staged-only toggle
  is gone.
- The right-click menu says **Stage** and **Unstage**.

**Licensing**

- A JetBrains Marketplace licence or trial is required; the tool window asks for one, with a key button to enter it.

**Name**

- The plugin, its tool window and its action are named **GitDiffGraph**.

**Fixes**

- A repository with more than one solution file: the graph analyses the solution Rider has open.
- The plugin finds its bundled analyser in every Rider install.

## 0.11.1

- Stage and unstage a type, or the lines behind a dependency, from the graph's right-click menu.
- Stage badges on every type and dependency line: staged, partly staged, unstaged.

## 0.11.0

- The **GitDiffGraph** tool window draws your uncommitted C# change as the graph of the types it touches, opened with
  `Ctrl+Shift+Alt+G`.
- Click a type to open Rider's diff of its files, the same diff the Commit view shows.
- Click a dependency line to see the changed lines that create it.
- Select files in the Commit view to highlight their types in the graph.
- A staged-only toggle limits the graph and the diff to what is staged.
- The graph refreshes by itself as files change; **Refresh** restarts the analysis.
