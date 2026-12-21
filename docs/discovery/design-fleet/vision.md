# Vision input: the evidence canvas (founder, 2026-12-21)

The founder added context after the architecture note. This page records it in his words where
possible, then names what it changes. It is discovery input, not a decision.

## What he described

- **A daily competitor watch.** Niche product, GTM and design accounts, tracked across social
  media (for example a post on X about overlaying journeys with analytics, and a LinkedIn post
  listing new AI-native design tools), summarised every day.
- **A mission control for the designer.** Contextual and human in the loop. You preview the
  journeys and flows the agents built, and cross-section them with signals from GTM and the
  product.
- **Decisions on the canvas.** "If I am able to review the whole journey on the canvas and take
  HITL cards decisions, like comments or proposals, based on evidence data and signals previously
  predefined, then this is my AI-native Figma or Claude Design or canvas."
- **Previewing the design system with its signals.** The design system, its rules and the data
  about how it performs, orchestrated in one view.
- **Many applications from one engine:**
  - GTM ads;
  - mission-control dashboards;
  - user-flow and journey-mapping reviews;
  - real data visualised;
  - a conversion funnel with live signals drawn on the canvas.

  Across GTM, product, creative, production, design and UI workflows, depending on the use case.
- **How the pieces split.** OpenBot and the agents bring scale. The prompts, MCP and plugins are
  the freemium and audit side, which doubles as GTM and problem validation.

### References he pointed to (not yet verified: too new for search)

- **User Flows Review** (Mona Biasia, ui-journey.bymona.dev): turns what an AI agent built into a
  user flow to review. Real screenshots, actions, decisions, errors and collapsible branches sit on
  one portable pan-and-zoom canvas. A commenter wished they could leave comments and instructions
  on the mock-ups.
- **Journeys overlaid with live analytics**: adoption rate, and the actions taken or avoided, drawn
  onto the journey (a post on X).
- **BELLA**: an open design system built on a context-based design-system lifecycle: from intent,
  to tokens, to an AI draft, to a pull request, to a gate, to a release, to shipping.

  This is close to the studio's own loop.

## The concept in one sentence

**An evidence canvas**: agents place their work on it (journeys, screens, flows, design-system
previews, ads), signals are drawn on top of it (analytics, funnels, competitors, feedback), and
every decision is a card pinned to the thing it is about, holding the evidence, a recommendation
and a person's ruling.

## What it changes in the discovery

1. **The canvas becomes the product's face, and the fleet is its engine.** The control room from
   Case A (a decision queue, a build track, checks and an activity log) turns into a spatial
   canvas: decisions sit on the screen or the step they are about, not in a list.
2. **Signals are a first-class input.** That means a new role, a market scout, for the daily
   competitor watch. It also means a signals layer: product analytics, funnels, competitors,
   feedback, design-system health.
3. **The canvas is A2UI's natural home.** The nodes are surfaces: a screen, a journey step, a
   signal overlay, a decision card, a token preview. They are rendered from catalogs, and the
   client's own design system is one of those catalogs. One engine, many canvases:
   - a journey review;
   - a funnel with live data;
   - a GTM board;
   - an ad set.
4. **The "it's a feature of Figma, Miro or Claude Design" risk is real.** The research found
   canvases and generation are what the big players own. What none of them joins up is the
   chain: our rules → the work agents did → the signals → a decision with its evidence → what
   was learned. That chain is the defensible part. The canvas is how people see it, and it could
   live in our app, inside Figma or Miro through their MCPs, or in Claude Design.
5. **The first buyer question comes back.** The canvas is described as the designer's mission
   control, while the first buyer was set as a product team with no designer. Either the canvas
   is first the tool of the person who wires the system (the founder's service, and designers
   later), or it's built for a founder or PM to rule from. Round 4 asks.

## New risks

- **Watching social media daily.** X and LinkedIn limit API access and scraping, and their terms
  forbid much of it. The scout needs a lawful source: official APIs, RSS, newsletters, or links
  people forward.
- **Building a canvas is a large job.** Use an existing canvas library (tldraw, React Flow) or
  host inside existing canvases. Don't write one from scratch.
- **Scope.** "Many applications" is the vision. The first version needs one canvas that a first
  buyer pays for.
