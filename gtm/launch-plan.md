# Launch plan: 4–7 January 2027 (draft, to agree)

Founder decision, 2026-12-26: keep both directions. They are two sides of one product.
- **A · Search first = the marketing site.** The home page: what it is, what you can run tonight,
  connect your agent.
- **B · Canvas first = the docs and the product.** The workflow catalogue: each workflow drawn as
  its loop, its docs, its runs and its gates. This is also what your agent sees.

And the rule for the launch: **the fleet runs its own GTM.** The launch is itself a workflow in
the catalogue ("Launch week"), and everything it produces is shown as proof.

## What "fully automated" means here

The fleet does everything except say yes. It drafts, schedules, measures and reports. A person
approves each post before it goes out, and each decision before it's taken. That's the brand
promise ("the agent proposes, a person rules"), so the launch can't break it. One approval a day,
in one place (`/mission` or a GitHub issue), is the target cost to the founder.

## Scope for launch week

| In | Out (after launch) |
|---|---|
| Marketing home (A) on getsystemix.vercel.app | Outside authors publishing |
| `/workflows` catalogue (B) with 6 seed workflows, each with a docs page | Ranking by other people's results (we show only our own runs) |
| Connect your agent: one command plus a copy-paste prompt | Payments, teams, scheduled runs as a paid plan |
| Manifesto page | The 3D force graph / OOUX canvas |
| Showcase: Case A (method and numbers only) and this repo's own runs | Author profiles |
| The "Launch week" workflow, running and shown live | |

The 6 seed workflows, all built from skills this repo already has:
1. UI reviewer (the engine spike, $0.08 a run, measured)
2. Design audit (`/design-audit`)
3. Pricing test (`/init-experiment` → `/write-variants` → `/measure` → `/close-experiment`)
4. Next bet (`/propose-experiment`)
5. Competitor watch (new: the daily rivals lens from the mission canvas)
6. Launch week (new: this plan, as a workflow)

## The GTM workflow the fleet runs

| When | Role | Does | Gate |
|---|---|---|---|
| Daily, 07:00 | GTM analyst | Reads yesterday's commits, runs, decisions and funnel; drafts one post and the day's digest | You approve, edit or drop the post |
| Daily, 07:30 | GTM analyst | Competitor watch: what rivals shipped, a short diff | None (read-only) |
| On approval | GTM analyst | Schedules the approved post (LinkedIn, X) | Already approved |
| Weekly, Monday | Experimenter | Reads the funnel and proposes the one next bet for the site | You approve |
| Each new run | Writer | Turns a finished run into a showcase entry (before/after, cost, result) | You approve |

Content pillars, one post a day in launch week:
1. **Show the run:** a before/after with its cost and result.
2. **The manifesto:** one belief a day, with the proof behind it.
3. **Workflow of the day:** one seed workflow and one command to try it.
4. **The meta story:** "this launch is run by the fleet". Show the approval card and the digest.

Channels: the founder's LinkedIn (main), X, GitHub (the repo and the plugin), and agents
(llms.txt, a markdown twin of every docs page). Show HN and Product Hunt wait until there are real
runs to show, probably the week after.

## Calendar

| Days | Work | Who |
|---|---|---|
| 26–28 Dec | Agree strategy, manifesto, brand, this plan | Founder |
| 28–30 Dec | Build the marketing home (A) and `/workflows` (B) from the canvas; 6 docs pages | Agent, review by founder |
| 29–31 Dec | Build the GTM workflow: post drafts, digest, competitor watch, approval card on `/mission` | Agent |
| 30 Dec–1 Jan | Connect PostHog, the post scheduler and the API key; dry run of the daily loop | Founder connects, agent runs |
| 2–3 Jan | Draft the launch-week posts (4–7 Jan); founder approves them; final checks | Agent drafts, founder rules |
| **Mon 4 Jan** | Site live. Post 1: the manifesto | Fleet, approved |
| Tue 5 Jan | Post 2: the UI reviewer, show the run | Fleet, approved |
| Wed 6 Jan | Post 3: the meta story, this launch runs itself | Fleet, approved |
| Thu 7 Jan | Post 4: workflow of the day + first digest of launch week | Fleet, approved |

## What only the founder can do (blockers, with dates)

1. **Agree** the strategy, manifesto, brand and this scope: by 28 Dec.
2. **The API key** (`ANTHROPIC_API_KEY` as a GitHub secret) so the scheduled jobs can run Claude.
   Without it the daily loop has to run from your own Claude Code: by 30 Dec.
3. **PostHog:** the site's own project. The only project I can reach today belongs to another
   product: by 30 Dec.
4. **The post scheduler:** connect LinkedIn and X to a scheduler (Postiz is available here) or post
   by hand from the approved drafts: by 1 Jan.
5. **npm publish** the CLI (0.4.0) so "Connect your agent" works for strangers: by 2 Jan.

## How we'll know it worked

Measured from 4 Jan: visits → "Connect your agent" copied → setup finished → first workflow run →
discovery call. Targets are set at the 28 Dec gate. No invented targets in this draft.

## Open questions

1. A domain before 4 Jan, or launch on getsystemix.vercel.app?
2. Does the marketing home replace the current landing page, or sit beside it until it's proven?
3. Is one approval a day the right cost, or do you want the week's posts approved in one sitting on
   2–3 Jan?
