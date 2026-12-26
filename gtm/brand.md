# Brand: look and feel (draft, to agree)

## The direction

A calm, classical marketplace: the genre 21st.dev, Vercel's templates and Raycast's store share.
The work is the colour; the frame stays quiet. We take the genre, not anyone's assets, copy or
layout.

This replaces the current site's look (the TVA "Amber Mainframe" theme) for the marketplace. Whether
the plugin docs and `/mission` follow is a founder call.

## Principles

1. **The workflow is the hero.** Every card shows the workflow drawn as a small loop or graph, and
   its result (a number, a before/after). Chrome is grey; content carries colour.
2. **Search first.** The home opens on a search box that takes a job ("launch a pricing test").
3. **Show the run.** A workflow page leads with the canvas: its steps, its gates, a real run's trace
   and cost.
4. **One accent, used for gates.** A person's decision is the only coloured thing on a canvas.
5. **Dark and light are equal.** Neutral greys, no tint.

## Starting tokens (to try on the canvas, not final)

| Role | Light | Dark |
|---|---|---|
| Background | near-white neutral | near-black neutral |
| Surface (cards) | white, hairline border | one step lighter, hairline border |
| Text | near-black | near-white |
| Muted text | mid grey | mid grey |
| Accent (gates, primary action) | one saturated colour, picked on the canvas | the same, lifted |

- Type: one neutral sans (Inter or Geist class) for UI, one mono for commands and ids. Large, tight
  headlines; 14–16px body.
- Shape: 12–16px radius cards, generous padding, hairline borders, no heavy shadows.
- Motion: hover previews a workflow running; the canvas draws its loop in. Off with reduced motion.

## Pages to draw first

1. Marketplace home: search, filter by job, a grid of workflow cards.
2. A workflow page: canvas, docs, runs, "Connect your agent".
3. An author profile: their workflows and showcased results.
4. "Connect your agent": the one-command and copy-prompt modal.

## First drawing (2026-12-26)

Two directions for the marketplace home on a 21st canvas:
https://21st.dev/a/2cd48f1b-ce3a-45ef-8891-8be8a7b45f0e (board sources in `canvas/`;
the live boards also carry later fixes).

- **A · Search first** = the marketing site (founder, 2026-12-26: keep both): light, search by job, a grid of workflow cards,
  each drawn as its loop with the gate in the accent.
- **B · Canvas first**: dark, the fleet drawn as the hero, workflows ranked by what their runs did.
  = the docs and the product: the workflow catalogue.

Only the UI reviewer's cost ($0.08 a run) is measured; every other number is a placeholder.
