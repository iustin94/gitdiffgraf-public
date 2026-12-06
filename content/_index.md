---
title: "GitDiffGraph for Rider: C# code changes as a graph"
description: "GitDiffGraph is a Rider plugin that draws a C# code change as a graph: which types changed, in what order they build on each other, and how they connect across projects."
layout: hextra-home
---

{{< hextra/hero-badge link="https://github.com/iustin94/gitdiffgraf-public/issues" >}}
  <span>Ideas and bug reports welcome on GitHub</span>
  {{< icon name="arrow-circle-right" attributes="height=14" >}}
{{< /hextra/hero-badge >}}

<div class="hx:mt-6 hx:mb-6">
{{< hextra/hero-headline >}}
  A visualization tool for&nbsp;<br class="hx:sm:block hx:hidden" />C# code changes
{{< /hextra/hero-headline >}}
</div>

<div class="hero-video" id="heroVideo">
  {{< themed-video src="videos/gitdiffgraph-in-browser.mp4" poster="videos/gitdiffgraph-in-browser-poster.jpg" label="Highlights of the graph page in a browser: the change as a graph, the baseline, a type's chain, its diff, a dependency's lines, search, staging, an agent's notes, a pull request with its review threads and what changed since your last review, and the whole architecture of a revision" >}}
</div>
{{< page-script src="js/hero-videos.js" >}}

<div class="hx:mb-12">
{{< hextra/hero-subtitle >}}
  GitDiffGraph is a Rider plugin that works alongside the Git diff. The diff shows a change line by line. The graph
  shows how those lines relate: which types changed, in what order they build on each other, and how they connect
  across projects. It also draws the whole architecture of any revision. Built for agentic development: review what your AI agent changed, and let the agent walk you
  through it on the graph.
{{< /hextra/hero-subtitle >}}
</div>

<div class="hx:mb-12">
{{< hextra/hero-button text="Get it on JetBrains Marketplace" link="https://plugins.jetbrains.com/plugin/io.github.iustin94.gitdiffgraph" >}}
</div>

<div class="home-section">

## Use it to review

</div>

{{< hextra/feature-grid >}}
  {{< hextra/feature-card
    title="AI-generated code"
    icon="sparkles"
    subtitle="The graph shows which types an agent added, removed and modified in your working tree, including ones you did not ask for. Connected to Rider's MCP server, the agent can pin notes on the graph to explain them."
  >}}
  {{< hextra/feature-card
    title="Uncommitted changes"
    icon="pencil"
    subtitle="The graph shows your own change before you commit it. Types and dependencies can be staged from the graph."
  >}}
  {{< hextra/feature-card
    title="Pull requests"
    icon="users"
    subtitle="Pick an open pull request and the graph draws what it changes, with its review threads on the types they were written on, its commits and what changed since your last review."
  >}}
  {{< hextra/feature-card
    title="Branch and commit comparison"
    icon="switch-horizontal"
    subtitle="Compare any two branches, tags or commits, or compare the working tree with any of them."
  >}}
{{< /hextra/feature-grid >}}

<div class="home-section">

## Built for agentic development

</div>

{{< hextra/feature-grid >}}
  {{< hextra/feature-card
    title="Review what the agent wrote"
    icon="eye"
    subtitle="Every type an agent added, removed or modified, and every dependency it created, drawn as one graph. Types you did not ask for stand out."
  >}}
  {{< hextra/feature-card
    title="The agent explains it on the graph"
    icon="chat-alt-2"
    subtitle="Connected to Rider's MCP server, the agent reads the graph, moves the view to what it is talking about and pins notes on the types and dependencies."
  >}}
  {{< hextra/feature-card
    title="Notes beside the graph"
    icon="annotation"
    subtitle="Numbered badges on types, dependencies, files and lines, the notes listed in a panel beside the graph. Written by the agent or by you, outdated only when the code they are on changes."
  >}}
  {{< hextra/feature-card
    title="Only while you look"
    icon="lock-closed"
    subtitle="The tools answer only while the GitDiffGraph window is open, on the project in focus."
    link="docs/agents"
  >}}
{{< /hextra/feature-grid >}}

<div class="home-section">

## See the whole architecture

</div>

{{< hextra/feature-grid >}}
  {{< hextra/feature-card
    title="Any revision, whole"
    icon="cube-transparent"
    subtitle="Architecture draws every type and dependency of the solution at the last commit, a branch or any commit, with no change marked."
  >}}
  {{< hextra/feature-card
    title="Zoom to open"
    icon="zoom-in"
    subtitle="Projects and namespaces start closed, one mark each, joined by one line per pair. Zooming into a box opens it, down to its types."
  >}}
  {{< hextra/feature-card
    title="Colour by layer or project"
    icon="color-swatch"
    subtitle="Boxes and types take the colour of their architectural layer or of their project, in Paul Tol's palettes for normal and colour-blind vision alike."
  >}}
  {{< hextra/feature-card
    title="The change drawn over it"
    icon="template"
    subtitle="A comparison is drawn over its base's architecture, so every type keeps its place and the change stands out in colour."
  >}}
{{< /hextra/feature-grid >}}

<div class="home-section">

## Features

</div>

<div class="feature-show" id="featureShow">
  <div class="feature-show-track">
    <figure>{{< feature-clip src="videos/features/01-structure.mp4" poster="videos/features/01-structure-poster.jpg" label="The whole change drawn as a graph of its types, boxed by project" >}}<figcaption><h3>Explore how a change is structured</h3><p>A graph of the types added, removed and modified since a baseline, and of the dependencies between them, laid out in layers so every dependency reads in one direction.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/09-agent-notes.mp4" poster="videos/features/09-agent-notes-poster.jpg" label="The graph with an agent's numbered notes on its types and dependencies, and the notes panel beside it" >}}<figcaption><h3>Let your agent explain the change</h3><p>An AI agent connected to Rider's MCP server moves the view to the types it explains and pins numbered notes on them, listed beside the graph.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/17-pull-request.mp4" poster="videos/features/17-pull-request-poster.jpg" label="A pull request on the graph: its description, reviewers and conversation on the left, its commits beside them, its review threads on the right" >}}<figcaption><h3>Review a pull request on the graph</h3><p>Pick an open pull request: the graph draws what it changes, beside its description, its reviewers, its conversation and its commits.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/18-review-thread.mp4" poster="videos/features/18-review-thread-poster.jpg" label="A review thread opened beside the graph, focused on the type it was written on, which carries the thread's badge" >}}<figcaption><h3>Read each thread where it was written</h3><p>A type or a dependency carries a badge with its open threads. Opening a thread focuses the graph on it; replying and resolving stay on GitHub.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/21-since-your-last-review.mp4" poster="videos/features/21-since-your-last-review-poster.jpg" label="Since your last review chosen in the commits: the types changed after the reviewer's latest review selected on the graph" >}}<figcaption><h3>See what changed since your last review</h3><p>The commits are listed with the reviews made on each. One click selects what the later commits changed.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/02-baseline.mp4" poster="videos/features/02-baseline-poster.jpg" label="The base and compare selectors in the header of the graph" >}}<figcaption><h3>Choose the baseline</h3><p>Compare the uncommitted changes with the last commit, a branch with the branch it left, or any two commits.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/03-grouping.mp4" poster="videos/features/03-grouping-poster.jpg" label="Types boxed by project and by namespace" >}}<figcaption><h3>Group by project and namespace</h3><p>Types are boxed by their project and namespace, so you see how the parts of the solution depend on each other and which ones a change spans. A box opens as you zoom into it.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/10-architecture.mp4" poster="videos/features/10-architecture-poster.jpg" label="The Architecture graph of a whole solution: its projects as closed boxes in layers, one line between each pair, the legend and the minimap" >}}<figcaption><h3>See the whole architecture</h3><p>Architecture draws every project of the solution at the last commit, a branch or any commit, layered by the dependencies between them.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/11-open-boxes.mp4" poster="videos/features/11-open-boxes-poster.jpg" label="One project zoomed into and opened: its namespaces as closed boxes with the lines between them" >}}<figcaption><h3>Zoom in to open a project</h3><p>Projects and namespaces start closed. Zoom into one and it opens to its namespaces, then to their types; double-click one to fit it in the view and hold it open. The Level slider shows how deep the boxes are open.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/12-tol-light.mp4" poster="videos/features/12-tol-light-poster.jpg" label="The architecture coloured by project in Paul Tol light" >}}<figcaption><h3>Colours for every reader</h3><p>Colour by layer or by project in Paul Tol's published palettes, made to be told apart in normal and colour-blind vision, with names that read on every colour.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/13-tol-pale.mp4" poster="videos/features/13-tol-pale-poster.jpg" label="The architecture coloured by project in Paul Tol pale" >}}<figcaption><h3>A softer palette</h3><p>Paul Tol pale gives the same graph quieter colours, for when the boxes should recede behind the names.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/14-seen-protan.mp4" poster="videos/features/14-seen-protan-poster.jpg" label="Paul Tol light as a protanopic reader sees it" >}}<figcaption><h3>As a red-blind reader sees it</h3><p>Paul Tol light under a protanopia simulation: every project keeps a colour of its own.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/15-seen-deutan.mp4" poster="videos/features/15-seen-deutan-poster.jpg" label="Paul Tol light as a deuteranopic reader sees it" >}}<figcaption><h3>As a green-blind reader sees it</h3><p>Paul Tol light under a deuteranopia simulation: the projects stay apart.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/16-seen-tritan.mp4" poster="videos/features/16-seen-tritan-poster.jpg" label="Paul Tol light as a tritanopic reader sees it" >}}<figcaption><h3>As a blue-blind reader sees it</h3><p>Paul Tol light under a tritanopia simulation: the projects stay apart.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/04-chain.mp4" poster="videos/features/04-chain-poster.jpg" label="A selected type with its whole chain highlighted" >}}<figcaption><h3>Follow a connection end to end</h3><p>Select a type and its whole chain is highlighted: everything it depends on and everything that depends on it, however many steps away. The chain's lines are drawn wider and the rest recedes.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/05-coupling.mp4" poster="videos/features/05-coupling-poster.jpg" label="A dependency selected in the graph and the lines that create it open in the side pane" >}}<figcaption><h3>Explore the coupling between two types</h3><p>Select a dependency to see its kinds (inherits, implements, holds, signature, creates, calls, uses) and the lines that create it; double-click it to open those lines.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/06-diff.mp4" poster="videos/features/06-diff-poster.jpg" label="A type selected in the graph and the diff of its file open in the side pane" >}}<figcaption><h3>Open the diff from the graph</h3><p>Double-click a type to open the diff of its files: in the side pane in the browser, in Rider's diff in Rider. Files selected in Rider's Commit view light up their types on the graph.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/07-search.mp4" poster="videos/features/07-search-poster.jpg" label="A search for Basket: the matching types stay lit and the rest dims" >}}<figcaption><h3>Search and filter</h3><p>Search types by name. Filter by status, by kind of dependency, and leave out test projects.</p></figcaption></figure>
    <figure>{{< feature-clip src="videos/features/08-staging.mp4" poster="videos/features/08-staging-poster.jpg" label="Staged types carrying their badge on the graph, the Stage and Unstage menu, and the legend" >}}<figcaption><h3>Stage from the graph</h3><p>Right-click a type to stage or unstage its files, or a dependency to stage the lines that create it. A staged one carries a filled badge, a partly staged one an outlined badge.</p></figcaption></figure>
  </div>
  <button class="feature-show-previous" type="button" aria-label="Previous feature">‹</button>
  <button class="feature-show-next" type="button" aria-label="Next feature">›</button>
  <div class="feature-show-dots"></div>
</div>
{{< page-script src="js/feature-show.js" >}}

<div class="home-section">

## How to use it

1. **Open the graph**

   The GitDiffGraph tool window (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd>) shows every type the change added, removed or modified, each in its status colour, and the dependencies between them.

2. **Choose what is compared**

   It starts with the uncommitted changes since the last commit. The `base:` and `compare:` selectors in the graph's header take a branch, a tag or a commit. **Architecture** draws one whole revision instead.

3. **Select a type**

   Click it. Its whole chain is highlighted, in both directions, its lines drawn wider. The rest recedes. Zoom in to open the project and namespace boxes.

4. **Open the diff**

   Double-click a type for Rider's diff of its files. Double-click a dependency for the lines that create it.

5. **Stage from the graph**

   Right-click a type or a dependency to stage or unstage it. Staged ones carry a badge.

6. **Let an agent explain it**

   Connect your AI agent to Rider's MCP server. It moves the view to what it explains and pins numbered notes, listed beside the graph.


</div>

<div class="home-section">

## Technical details

</div>

{{< hextra/feature-grid >}}
  {{< hextra/feature-card
    title="Roslyn analysis"
    icon="badge-check"
    subtitle="Dependencies are read by Roslyn, the C# compiler. Seven kinds are drawn: inherits, implements, holds, signature, creates, calls, uses."
  >}}
  {{< hextra/feature-card
    title="Runs locally"
    icon="lock-closed"
    subtitle="The analyser is bundled with the plugin and runs on your machine with your .NET SDK. Nothing is uploaded."
  >}}
  {{< hextra/feature-card
    title="No telemetry"
    icon="shield-check"
    subtitle="The plugin records no telemetry and no usage data. Its one connection out is the pull request mode reading GitHub with the account signed in to Rider. Your code and the graph stay on your machine."
  >}}
  {{< hextra/feature-card
    title="MCP toolset"
    icon="puzzle"
    subtitle="Thirteen tools in Rider's own MCP server: open the window, read the graph and the view, focus, fit, and pin, edit, list and remove notes on types, dependencies, files and lines."
    link="docs/agents"
  >}}
{{< /hextra/feature-grid >}}

<div class="hx:mt-16 hx:mb-8">
{{< callout type="info" >}}
  **Found a bug or have an idea?** [Open an issue on GitHub](https://github.com/iustin94/gitdiffgraf-public/issues/new): bug reports, suggestions and feature requests all go there. You can also browse [the open issues](https://github.com/iustin94/gitdiffgraf-public/issues) to see what's already planned.
{{< /callout >}}
</div>
