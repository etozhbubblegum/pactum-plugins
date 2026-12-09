# Changelog

## Documents 1.13.5

- Comment field: the composer gets its own paint scope and layer (`contain`, `will-change`), and the sticky header, footer and tool bar drop their backdrop blur while a composer is open, so typing does not repaint the diagrams beneath. No review-storage change.

## Documents 1.13.4

- Comment field stays responsive on long documents with diagrams: besides the page refresh, every other background reload (the 5 s agent-status poll, the tree and batch reloads on file-watch events, the control refresh after a write) now waits while a composer is open and runs once when it closes. A reload that finds the same tree or batch no longer replaces the store object, so the page and its diagram canvases are not re-rendered for nothing. No review-storage change.

## Documents 1.13.3

- Fix lost and delayed letters in the comment field on long documents: the field is uncontrolled, and the 15 s, focus and realtime refreshes wait while a composer is open and run once when it closes. No review-storage change.

## Documents 1.13.2

- Support the unified tab registration and panel controller in bb 0.48 while retaining bb 0.46 fallback paths. Keep existing tab IDs, current-surface navigation, instance parameters and host refusal behavior.
- Preserve the existing review format, reader state and public plugin ID. Minimum bb and SDK requirements are unchanged.

## Mermaid flowchart 0.3.1

- Fix feedback between changing SVG bounds and pointer coordinates during drag. The grabbed node tracks the pointer inside the visible scrollport.
- Pan outside the visible area only after 650 ms, ramp over 400 ms, and cap speed at 24 CSS px/s independently of zoom and frame rate.
- Preserve the screen anchor on drop and stop on Escape, cancellation, lost capture or window blur. Reset restores the natural view.
- Draw removed-edge ghosts only when their original anchors and complete routes remain valid; otherwise retain removals in the change list.
- Restore the approved square Pactum V03 mark and upright Fraunces wordmark on the landing.
- No source or stored-coordinate format change.

## Documents 1.13.1

- Heading gutters show the section-read action and comment action without a duplicate single check. The gutter stays 76 px wide; touch targets wrap inside it.
- Public landing examples use the real Documents renderer and Mermaid canvas, with a synthetic comment-to-agent review round, table resizing, tracked folders and independent Git readers.
- No review-storage schema change.

## Mermaid flowchart 0.3.0

- First standalone public visualizer package in this collection.
- Compare Mermaid flowchart nodes and connections, including removed elements.
- Move nodes by pointer, touch or keyboard without editing source; attach comments to diagram elements through Documents.
- Self-contained parser, layout engine, English/Russian localization and contract tests.

## Documents 1.13.0

First public Pactum Docs source release for bb.

- Standalone Documents package with English documentation and source comments.
- Document information popover: absolute/relative paths, copy controls, file type, size and original-file download.
- New files start human change tracking on their first explicit viewer opening; passive discovery and agent registration alone do not mark the initial draft unread.
- Adjacent visual change groups are marked read in one action, including review-pass navigation and Undo.
- English default interface with optional Russian localization.
- Secret masking, annotation anchoring, causal read receipts, review rounds and the open visualizer contract retain existing storage compatibility.
- Update Zod to 4.6.7 to address GHSA-mrhx-c7xc-m3w5.
- Self-contained public test corpus, CI and GitHub Pages project site.

No `.bb-docs` schema migration is introduced by this release.

The CLI core check also verifies repositories that ignore `.bb-docs`: generated test data is carried between its temporary clones without changing the source checkout.
