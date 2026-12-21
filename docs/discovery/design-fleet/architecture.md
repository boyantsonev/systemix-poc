# Architecture option: OpenBot + A2UI + MCP (2026-12-19)

The founder asked to consider an architecture built on OpenBot, A2UI and MCP. This is an
option for the Develop phase, not a decision. "OpenBot" here means **CopilotKit's OpenBot**, the
only OpenBot that speaks AG-UI and pairs naturally with A2UI. To be confirmed by the founder.

## The three parts, as their docs describe them

**OpenBot (CopilotKit)** is "a modular, self-hostable workspace for AI coworkers", from the makers
of AG-UI.

- **Licence:** the application template is MIT. CopilotKit Intelligence (durable conversations,
  memory, learning, governance) is licensed separately: free for local and evaluation use, a
  production licence for Kubernetes.
- **Bots:** "A Bot is any endpoint speaking AG-UI." That covers the Claude Agent SDK, Google ADK,
  LangGraph, Mastra and others, or hosted agents such as Claude Managed Agents. A Bot with no
  endpoint runs on OpenBot's own LangGraph engine.
- **What each Bot has:** conversations, routines, memory, skills, apps, a computer, approvals
  and activity.
- **Approvals:** Cedar rules ("forbid is evaluated before permit"), with an approval before a
  Bot sends.
- **Identity:** identity, permissions and audit are enforced by the backend.
- **Front ends:** Mac, Windows, web, iOS and Android; Slack and Teams in early access, plus text.
- **MCP:** "AG-UI connects agents, MCP connects tools": governed MCP for Drive, Notion,
  Composio, or any MCP server.
- **Hosting:** Docker, a single container, or Helm on any Kubernetes. Storage is Postgres.
- **A2UI:** not mentioned. Its own "components instead of prose" gallery is separate.

**A2UI** (Google, Apache 2.0) is a protocol for agent-generated UI: "UI using data, not code".

- **What an agent sends:** surfaces, components from a catalog, and a data model.
- **Rendering:** the client renders them "with its own trusted components, so no code is
  executed and the host app keeps its design system."
- **Catalogs:** defined in JSON Schema, validated by a CLI and an SDK, and negotiated with the
  agent.
- **Renderers:** React, Angular, Lit, Flutter, and alpha SwiftUI and Jetpack Compose.
- **Transports:** A2A, ADK, AG-UI and CopilotKit runtimes, and MCP. It can render inside MCP Apps.
- **Status:** v1.0 is the current spec. "Declarative design-system primitives" are still on the
  roadmap.

**MCP** connects the tools: our studio CLI, Figma, GitHub, Linear, Notion.

## How Systemix would sit on them

```
 people ── OpenBot front ends (web, desktop, mobile, Slack, Teams)
                │  AG-UI (events, approvals, A2UI surfaces)
 ┌──────────────┴───────────────────────────────────────────┐
 │ OpenBot workspace: identity, Cedar approval rules, audit │
 │  Bots = the fleet's roles                                │
 │   orchestrator · DS steward · UI reviewer ·              │
 │   prototyper · UX writer + researcher                    │
 └──────┬──────────────────────────────┬────────────────────┘
        │ AG-UI endpoints              │ MCP
 role agents (Claude Agent SDK,        studio MCP server (rules check,
 Codex or another) + SKILL.md          tokens lint, audit, score, loops,
 skills + studio/rules.md              proposals) · Figma · GitHub ·
                                       Linear · Notion · PostHog
```

1. **Each role is a Bot.** The role agent runs on the Claude Agent SDK (or Codex) behind an AG-UI
   endpoint, with its SKILL.md skills and the client's `studio/rules.md`. The orchestrator is
   the one front door: it routes to the roles and holds the gates.
2. **The studio CLI becomes an MCP server.** Every count, score and check stays code (as today),
   and any agent can call it: ours, the client's own, Figma's. This is the start of "the layer
   every agent obeys" (the founder's "both, fleet first").
3. **Approvals by risk become Cedar policies.** The rules Case A hard-coded (an approver's own
   request is a go for undoable work; anything else waits; a bot's yes never counts) are written
   as policies, and the gate holder (the founder or PM) approves in OpenBot or in Slack.
4. **A2UI carries two catalogs:**
   - **The Systemix catalog**: the fleet's own surfaces. A decision card (options, a
     recommendation, the evidence), a check verdict, the token preview, a variant picker, the
     loop ring, the control room. One definition, rendered on web, desktop and mobile.
   - **The client's design system as a catalog.** The client's own components, described in
     JSON Schema, so the prototyper composes screens from the client's real components, rendered
     natively with no generated code to trust.

     Building that catalog is a concrete deliverable for the paid wiring service: "we wire your
     design system so every agent can build with it."

## Why it fits

- It matches what the founder asked for: every channel, a trained team, safe to let loose, and
  the fleet first then the layer.
- What we would not build: channels, identity, audit, approval plumbing and hosting. That's
  the parts the research found commoditising.
- What stays ours: the role skills, the rules and evals, the studio MCP server, the two A2UI
  catalogs and the wiring service. That's the parts the research found defensible.
- **The A2UI catalog is the design system in a form agents can render.** That idea is new, and
  it is close to the studio's whole thesis.

## Risks and unknowns (to spike before deciding)

1. **OpenBot's licence and cost.** Durable memory and governance in production need CopilotKit
   Intelligence's licence. What does it cost, and can we sell a fleet on top of it?
2. **OpenBot and A2UI together.** OpenBot doesn't mention A2UI. A2UI's docs say AG-UI and
   CopilotKit runtimes can carry it. Unverified until a Bot renders an A2UI surface in OpenBot.
3. **Slack and Teams don't render A2UI.** There, surfaces need a text or Block Kit / Adaptive
   Card fallback. The rich control room lives in OpenBot's own front ends.
4. **Design-system catalogs are early.** A JSON Schema catalog works today, but A2UI's
   "declarative design-system primitives" are not out yet. How a company registers its own
   catalog is still to read in the spec.
5. **Maturity.** OpenBot is at about 1.2.x, and Slack and Teams are early access. A2UI's
   SwiftUI and Compose renderers are alpha.
6. **Case A comparison.** Case A's own listener is about 4,800 lines with seven review rounds
   behind its safety core. OpenBot would replace most of that, but Case A's lessons (agent caps,
   short replies enforced in code, cost per run) must be carried over as settings or tests.

## A spike to settle it (one to two weeks)

Since round 4, the spike builds **Systemix's own mission control**: one canvas of Systemix's
journey (visit → install → check → setup → paid) with its four signal lenses and decision cards.
It builds the canvas two ways to decide where it lives:

- our own web app on a canvas library;
- a Claude artifact.

Part 1 (where it lives) is done: see `spike.md`. Part 2 (the engine) is done as far as it can run
without Docker: see `spike-engine.md`. The original plan:

1. Run OpenBot locally (Docker). Add one Bot: the UI reviewer, on the Claude Agent SDK, behind
   AG-UI, with the studio CLI as an MCP server.
2. Ask it, in OpenBot and in Slack, to check a branch. It returns a check verdict as an A2UI
   surface, with a text fallback in Slack.
3. Write the gate rule in Cedar: the founder or PM approves a fix, and the agent can't approve
   itself.
4. Render one screen from a small JSON Schema catalog of this site's components.
5. Write down what broke, the licence answer, and the cost per run.
