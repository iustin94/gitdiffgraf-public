---
title: "How it works"
description: "How GitDiffGraph reads both sides of a change with Roslyn, compares the two graphs of types, and where its limits are."
weight: 2
---

Each side of the change is restored and loaded by Roslyn, a commit from a temporary worktree and the working tree
where it is, and a symbol graph is built per side: the types in the repository and the dependencies between them. The
two graphs are compared and the difference is drawn over the base's architecture. A side's graph is cached by its
content, so a side already read loads from the cache; on the changed side only the projects holding changed files are
compiled. While the analysis runs, the types are drawn first from the code's syntax, and the lines follow once it
ends.

## Screenshots

{{< themed-picture src="images/screenshots/01-the-change-as-a-graph.png" alt="The change as a graph" >}}
{{< themed-picture src="images/screenshots/02-one-type-and-what-depends-on-it.png" alt="One type and what depends on it" >}}
{{< themed-picture src="images/screenshots/03-the-same-diff-as-the-commit-view.png" alt="The same diff as the Commit view" >}}
{{< themed-picture src="images/screenshots/04-stage-from-the-graph.png" alt="Stage from the graph" >}}
{{< themed-picture src="images/screenshots/05-the-graph-settings.png" alt="The graph settings" >}}

## Limits

- C# only. Other changed files are listed with their hunks but have no node.
- A dependency Roslyn cannot resolve (a package that did not restore, generated code not on disk) is missing from the
  graph.
- Both sides must load: a commit that does not restore gives no graph.

Hit a limit that blocks you? [Tell us on GitHub](https://github.com/iustin94/gitdiffgraf-public/issues/new).
