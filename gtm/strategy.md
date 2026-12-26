# Strategy (draft, to agree)

## 1. Positioning in one line

**21st gives your agent taste. Systemix gives your agent a way of working.**

Systemix is a marketplace of ready-made agentic workflows for building and growing a product.
They sit on the product's own design system, which every workflow reads first and writes back to. They cover design systems, UI/UX, product, experiments and GTM. Each is a preset you can customise
through a structured setup, documented, previewed on a canvas, and proven by the runs it has done.
Your own agent (Claude Code, Codex, Cursor) runs them, and a person rules at every gate.

For the category question ("is it n8n?"): n8n and other workflow tools connect any app to any app.
Systemix does one job, product work, with the opinions built in: roles, rules, gates and evidence.
You don't wire it from blank nodes. You pick a workflow that already works and tune it.

## 1b. The layers: design is the foundation, not one category

(The catalogue's shelves follow the fleet's verticals in §4; the four layers below are how they stack.)

The catalogue sits on top of the product's **design system**, and every workflow reads it first.
That's what makes Systemix more than a workflow store: the three pillars are deploy a design system,
keep it from rotting, and orchestrate design sprints.

| Layer | What it is | Workflows |
|---|---|---|
| **1. Design system (the foundation)** | `design/` in the product's repo: `DESIGN.md`, `tokens.css`, `guardrails.mdx`, components, `decisions/`. The rules plus the reasons, written for agents. Every workflow reads it before acting and writes its decision back. | Set up a design system (`/design-interview`, `init`) · Design audit · Drift guard (`/drift-report`) · UI reviewer · Sync a Claude Design output |
| **2. Product design (UI/UX)** | The work done on top of the system: screens, flows, copy, research, accessibility | Design sprint (frame → diverge on a canvas → decide) · Prototype variants · UX copy review · Accessibility review · Five interviews |
| **3. Product and growth** | Bets measured against the product | Pricing test · Next bet · Growth audit |
| **4. GTM** | Getting it to people | Competitor watch · Weekly digest · Launch week |

Layers 2–4 get better because layer 1 remembers. A sprint's decision becomes a rule, a test's
learning becomes a token or a pattern, and the next run reads them. This is our answer to 21st's
"Taste": 21st saves what you like; Systemix keeps the whole system, its rules, and the evidence
behind each one.

On the site, the design system is also a page: the workflow catalogue (B) has a **Design system**
view for your product, with its tokens, components, rules and decisions, drawn live from `design/`.
That's the "design system documentation" part of the product.

## 2. Who it's for (ICP)

| | Who | The pain | What they get first |
|---|---|---|---|
| **Primary: the builder** | Solo founders and teams of 2–3 shipping with AI agents, no designer, no growth team | Agents ship fast and drift: no design system, no process, no idea what worked | A free workflow that runs tonight in their own agent: an audit, a UI review, a pricing test |
| **Primary: GTM** | Founder-led GTM, the first growth or marketing hire | Launches, ads, landing tests and competitor tracking are manual and unmeasured | GTM workflows with the measurement built in (PostHog, the funnel registry) |
| **Supply: the workflow author** | Designers, design engineers, growth people and consultants who already have a process | Their process lives in their head or a Notion page; it doesn't scale or sell | A place to publish it as a workflow, get credit, and be hired to set it up |
| **Later: small product teams** | 5–20 people with a design system to keep | Rot, duplicate components, no shared decisions | Team gates, the shared canvas, scheduled runs |

The buyer is the builder. The author is what makes the marketplace worth visiting. Discovery
named the builder first; the author side is new and needs its own interviews.

## 3. The value, per ICP

- **Builder:** "Ship like you have a design and growth team, without hiring one." Time saved (a
  workflow that took months to refine, ready in one command), quality you can see (the check and
  the score), and decisions that compound (every run leaves evidence the next run reads).
- **GTM:** "Every launch is an experiment, and every experiment leaves a lesson." Measured tests
  instead of guesses; the weekly digest writes itself.
- **Author:** "Your process, as a product." Reach, a public record of results, paid setup work.
- **Everyone:** the agent is trusted because it can't rule. The gate model is the brand promise.

## 4. What the "system" fleet is: one agent per vertical

The fleet is **one agent per vertical**, each owning its jobs end to end. The orchestrator runs
them as one loop, and a person rules at every gate. The catalogue is organised the same way, so
a vertical is both an agent and a shelf of workflows.

| Vertical | Agent owns | Jobs (workflows) | Gate it stops at | Never does |
|---|---|---|---|---|
| **System** (the foundation) | The design system in `design/`: tokens, components, rules, decisions | Set up a design system · Design audit · Drift guard · UI reviewer · Claude Design sync · System docs | You approve a new rule, token or component | Change a rule on its own |
| **Product** | Screens, flows and copy, built on the system | Design sprint · Prototype variants · UX copy review · Accessibility review | You pick the direction | Pick the winner |
| **Research** | What users and the market say | Five interviews · Synthesis · Competitor watch · Desk research | You decide what it means | Invent evidence |
| **Growth** | Experiments and the funnel | Pricing test · Next bet · Growth audit · Funnel wiring (PostHog) | You close the experiment | Close an experiment |
| **GTM** | Getting it to people | Launch week · Daily post · Weekly digest · Showcase entry | You approve every post | Post without a person |
| **Engineering** | Code that ships the decisions | Build from an agreed design · Review a PR · Tests and CI · Release | You merge | Merge its own PR |
| **Orchestrator** | The loop across all verticals | Status · Next step · Route work to a vertical · Prepare the gate brief | It never rules; it stops at every gate | Skip a gate |

Whiteboard of the loop (private to the founder until shared): https://claude.ai/artifact/8JC4fcVPmYuVc1Z1beW3ET

How they connect: Research feeds Product and Growth; Product builds on System; Engineering ships
what Product and Growth agreed; Growth measures it; GTM tells people; every decision is written
back to System. The orchestrator keeps the order and asks the right person.

What exists today: System, Growth and the Orchestrator are mostly built (the skills, `systemix
loop`, the studio's `loops` gates). Product, Research and GTM are partly built as skills.
Engineering is Claude Code itself plus the repo's CI. No vertical is a separate agent product yet;
each is a set of skills with one owner role.

"The fleet" is also the bundle: install every vertical and you have a working product team's
process. Each workflow is free on its own; the whole fleet wired to your product is what's paid
(see 6).

## 5. The network effect

Four loops, from fastest to strongest:

1. **Fork loop (content):** a builder installs a workflow, tunes it, and can publish the fork. More
   workflows → more search traffic → more builders. Same as templates on any marketplace.
2. **Evidence loop (data, the moat):** every run can share anonymised results back: cost per run,
   time, the gate outcome, and the metric it moved. Workflows are ranked by what they did, not by
   likes. Nobody else has this, because nobody else has gates and evidence in every run.
3. **Showcase loop (people):** outstanding work is shown as a before/after with its workflow and its
   numbers, on the author's profile. A builder sees a result, installs the workflow, and can hire
   the author. That connects the ICPs: builders find experts, experts find clients.
4. **Agent loop (distribution):** agent-readable docs, an MCP server and llms.txt mean an agent
   asked "how do I run a pricing test?" finds a Systemix workflow and installs it. Agents become a
   channel.

What has to be true: sharing results is opt-in and anonymised; a result is never shown without its
source run; authors own their workflows (MIT by default).

## 6. Free vs paid

The rule, borrowed from 21st: **free where the user's own agent does the work; paid where we run
something or a person does.**

| Free | Paid, self-serve | Paid, service |
|---|---|---|
| Browse, search, install every workflow | Scheduled runs (the loop runs nightly without you) | Setting up the fleet on your product: 1 month small, 3–6 months larger (from discovery) |
| Run them in your own agent, locally | The shared canvas and gates for a team | Training the design system's rules on your product |
| Publish workflows, a profile, the showcase | Verified workflows with support | Hire a marketplace author for setup |
| The free scored audit | Private workflows for a team | |

Prices aren't set. Discovery said "affordable" and "starting from"; that stays open until the
interviews.

## 7. Touchpoints (where people meet it)

| Moment | Touchpoint | What it must do |
|---|---|---|
| Hears of it | A showcase post (before/after + numbers), an agent's answer, a forked workflow | Show a real result in one picture |
| Looks | The marketplace home: search by job, the canvas preview of a workflow, its runs | Answer "what does it do, and did it work?" in 10 seconds |
| Tries | One command, or a copy-paste prompt, "Connect your agent" | Run a first workflow within 5 minutes, free, no key |
| Gets value | The first verdict or audit in their own repo | Leave a decision and a lesson behind |
| Comes back | The weekly digest, the canvas, a gate waiting on them | Make the next decision easy |
| Pays | Scheduled runs; a team; the setup service | Be the obvious next step after a few free wins |
| Spreads | Publish a fork, share a result, get hired | Give the author credit and a link |

## 8. The bets to test first

1. Builders will install a workflow for the *job* ("run a pricing test") over a role or a tool.
2. Results with numbers beat likes as the reason to install.
3. Authors will publish for credit and setup work, without a revenue share at first.
4. A copy-paste prompt converts better than a CLI command for founders who aren't engineers.

## Open questions for the founder

1. Is "a way of working" the right promise, or is it "a team" (the fleet) first?
2. Do we open the marketplace to outside authors at launch, or seed it with our own six roles first?
3. The name: does the marketplace keep Systemix, or wait for the contextcraft brand?
4. Is sharing run results back (the evidence loop) acceptable to founders? It needs an interview
   question.
