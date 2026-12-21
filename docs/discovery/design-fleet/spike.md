# Spike, part 1: where the mission control lives

Run on 2026-12-21. Question: should Systemix's own mission control live in our web app on a canvas
library, or in a Claude artifact? Both were built from the same data so the comparison is fair.
The engine half (OpenBot, Cedar, the studio as an MCP server) is part 2 and has not started.

## What was built

- **The data**: `scripts/mission-snapshot.mjs` writes `src/lib/mission/snapshot.json`. It holds
  the journey (visit → read → install → ask for a call → ask for setup → pay), the four lenses,
  and five decision cards, each pinned to the step it moves. It also writes the same data as an
  A2UI-shaped surface (components bound to a data model). That shape follows A2UI v1's split of
  components and data, but it was not checked against an A2UI catalog or renderer.
- **A · in the app**: `/mission`, a React Flow canvas (`src/components/mission/MissionCanvas.tsx`)
  using the site's tokens. It is noindex and in `robots.ts`'s disallow list. Nothing links to it.
- **B · an artifact**: `spike/mission.html`, built from `spike/mission.template.html` by the same
  script. It is a private artifact: https://claude.ai/artifact/JGrMSweBtYJ5ogYtBu4z8f
- Both have lens toggles and approve / rework / drop on each card. A ruling is not saved
  anywhere real in either one.

## What the data really says (no numbers were invented)

| Lens | State | Why |
|---|---|---|
| Product analytics | **not connected** | The only PostHog project this session can read is a different product's. None of the site's funnel events are in it. |
| Design-system health | live | Studio score 52/100 (forming); the landing has 0 blocks and 43 T4 flags. |
| Customer feedback | empty | 0 of 5 interviews. |
| Competitor watch | seeded | Five dated items from `desk-research.md`. The daily scout is not built. |

**The first thing the canvas showed was a gap.** The founder's own funnel can't be seen from
here, so "Connect the site's PostHog" became a decision card at the top of the journey.

## A vs B

| | A · app route (React Flow) | B · Claude artifact |
|---|---|---|
| Who can open it | Anyone with the URL once deployed: noindex is not access control | Private by default; shared with co-founders from its Share menu |
| On a phone | Pan and zoom work but are awkward; nodes are small | Reads well: steps stack, cards sit under them |
| A real canvas (pan, zoom, many nodes) | Yes. This is what journey and flow reviews need | No. A page, not a canvas |
| Fresh numbers | At each build or deploy, or live with an API route | A snapshot; it goes stale until the script reruns and the page is republished |
| Saving a ruling | Needs an API route that writes to the HITL queue (`packages/mcp-server`) | Needs the artifact's db capability; not tried |
| Cost to change | A PR, CI and a deploy | One script run and one publish |
| Fits the A2UI path | Yes: the nodes are already component + data | Only as a renderer of the same JSON |

## Recommendation (the founder rules)

For a solo founder or a team of 2–3, **make the artifact the daily home first**. It is private,
it works on a phone, and it needs no auth or deploy. Then:

1. Let rulings persist through the artifact's db capability, and have a scheduled run read them
   back into `studio/` as gate outcomes. This is the HITL loop.
2. Keep the React Flow route for what needs a real canvas: reviewing a prototype's flow or a
   journey with many screens. Put it behind auth before any deploy. Today it shows internal
   decisions (the Case A permission, for one) to anyone who finds the URL.
3. Connect the site's PostHog project before anything else, because the analytics lens drives
   most cards.

## Found on the way

- **The studio score improves when clean files are added.** Drift is counted per 100 UI files,
  so the two new spike files moved drift from 19 to 21 with no change in real drift (17 critical
  either way). That's a scoring flaw worth a rules row, or a change to count drift per line.
- The artifact needs a template plus a build step to stay in sync with the repo. The app route
  reads the JSON directly.

## Not tested yet

- Live data in either variant. The artifact's mcp and connector capabilities are untried.
- An A2UI renderer: the data has the right shape, but no A2UI code renders it.
- Part 2, the engine: OpenBot locally (Docker may not be available here), the UI reviewer bot,
  the Cedar gate rule, and the licence and cost per run.

## Rerun it

```
node scripts/mission-snapshot.mjs     # rewrites snapshot.json and spike/mission.html
npx next dev -p 3001                  # then open localhost:3001/mission
```
