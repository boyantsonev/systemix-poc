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
  script at the time. It is a private artifact: https://claude.ai/artifact/JGrMSweBtYJ5ogYtBu4z8f
- Both have lens toggles and approve / rework / drop on each card. During the comparison, neither
  one saved a ruling anywhere real.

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

## Recommendation and decision

I recommended the artifact as the daily home. **On 2026-12-21 the founder chose the app canvas
instead.** What changed in the app so it can be the home:

- **Rulings are real.** The approve / rework / drop buttons post to `/api/mission`:
  - On a studio gate (G-001 today) they run `loops gate`, so the ruling lands in the goal's
    `decisions.md` and the goal moves on. The card says whose ruling it records (the holder of
    the role the gate waits on), and the studio CLI still refuses a wrong step or name.
  - On a to-do card they go to `studio/.state/mission-rulings.json` (not committed).
  - Gate cards now come from `loops status`, so a new goal's gate shows up without code changes.
- **Local only.** `/api/mission` answers only same-origin requests on localhost (the shared
  `rejectNonLocal` guard, now in `local-routes.test.ts`). `/mission` answers 404 on a deployed
  site, because it shows internal decisions. Using it from a phone or with co-founders needs auth
  first. That is the main thing this choice gives up against the artifact.
- **Fresh data.** The page reads the snapshot on each request; Refresh reruns the script.
- The artifact page (`spike/mission.html`) stays as the spike record and is no longer rebuilt.

Still first: connect the site's PostHog project, because the analytics lens drives most cards.

## Found on the way

- **The studio score improves when clean files are added.** Drift is counted per 100 UI files,
  so the two new spike files moved drift from 19 to 21 with no change in real drift (17 critical
  either way). That's a scoring flaw worth a rules row, or a change to count drift per line.

## Not tested yet

- Live data in either variant. The artifact's mcp and connector capabilities are untried.
- An A2UI renderer: the data has the right shape, but no A2UI code renders it.
- Part 2, the engine: OpenBot locally (Docker may not be available here), the UI reviewer bot,
  the Cedar gate rule, and the licence and cost per run.

## Rerun it

```
npm run dev                           # then open localhost:3001/mission
node scripts/mission-snapshot.mjs     # or Refresh on the page
```
