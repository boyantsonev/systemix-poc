# Teardown: 21st.dev (read 2026-12-26)

Sources: its home page, /pricing, /docs and /mcp. /inspiration, /review and /iteration are behind
a sign-in, so what they do comes from the home page and docs copy, not the pages themselves.

## What it is

> "21st: Give your agent taste. Find real screens, save what you like with a reason, and compare
> what your agent makes on a canvas."

A taste layer for coding agents, on top of 12,000+ community React/shadcn components.

## The four parts

| Part | What the person does | Why it matters for us |
|---|---|---|
| **Inspiration** | Searches a *moment* ("send invitations"), not a name, across real apps, sites, videos and components. | Search by job, not by tool. Ours: "launch a pricing test", "review a PR for the design system". |
| **Taste** | Saves what they like *with a reason*. The agent reads it before it designs. Per project, shareable with a team. | The reason is the asset. Ours: decisions and learnings with evidence (we already have `LEARNINGS.md` and gate decisions). |
| **Canvas** (iteration) | The agent puts directions side by side; the person comments on a spot and gets the next version. | Same as our gates: the agent proposes, a person picks. |
| **Design Bug Bot** (review) | Reviews UI code in commits and PRs, scores it, suggests fixes. | That's our UI reviewer from the engine spike. |

## How it connects to the agent

- One command: `npx -y @21st-dev/cli@latest setup` in the project folder. It adds a plugin, an MCP
  server and a CLI to Claude Code, Codex, Cursor and others, and signs you in once. No API key.
- A "copy prompt" option: paste one prompt into your agent and it sets itself up.
- Agent-native docs: every page has a markdown twin, plus llms.txt and OpenAPI. Agents are treated
  as a second audience.
- MCP tools: find, show, create, check. Taste tools: recall, learn, forget.

## Money

- Free: one person, 2 projects, unlimited browsing and saved references, 2 "unlocks" a day,
  5 bot reviews once. Taste and Canvas are free because **the user's own agent does the drawing**.
- Professional: $10/editor/month yearly ($15 monthly), unlimited projects and unlocks, 300 AI
  credits a month. Extra credits: 100 for $5.
- Levers: free search as the hook, a sign-in wall on the rich pages, a daily unlock cap, a one-time
  bot quota.

## What to take, and what not

**Take:**
1. Search by the job to be done.
2. Saved choices with a reason, read by the agent.
3. One-command setup, plus a copy-paste prompt.
4. Free where the user's agent pays the compute; paid where we do.
5. Docs written for agents too.

**Don't take:** its assets, copy, layout or name. The genre (a calm, minimal marketplace with a
search box, cards and a canvas) is shared; the brand stays ours (`brand.md`).

**Where we differ:** 21st sells taste for *one screen*. We sell a *process* across the whole product
loop (frame → build → check → measure → decide), with a person at every gate and evidence after
every run. 21st's unit is a component; ours is a workflow and the result it produced.
