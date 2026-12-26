# Fleet architecture: tools, memory and runtime (draft, to agree)

Drawn on the whiteboard beside the loop: https://claude.ai/artifact/8JC4fcVPmYuVc1Z1beW3ET

## Recommendation for launch

The fleet runs on **Claude Code**, so there is nothing new to host.

| Layer | What | Exists today |
|---|---|---|
| Where you rule | `/mission` daily card, GitHub PRs, later a Slack thread (Claude Tag) | `/mission` (local), PRs |
| Orchestrator | A scheduled Claude Code cloud task (at most hourly) that runs `systemix loop` and the studio's `loops`, routes work and collects the day's gates | `systemix loop`, `loops` CLI, crons in `.github/workflows/` |
| Vertical agents | Claude Code subagents, each with its own `tools` allowlist, `mcpServers` and `memory` folder (subagent frontmatter) | skills; no subagent files yet |
| Policy | Cedar gates (`spikes/engine/gates.cedar`) + the autonomy dial (`write-policy`, starts at ghost). An agent can't rule; a write tool needs a person's approval | spike + `src/lib/contract/write-policy` |
| Memory of record | The repo: `design/`, `experiments/LEARNINGS.md`, `studio/`, `gtm/`, decisions | yes |
| Dreaming | Nightly: read the day's runs, condense learnings, propose rule changes as HITL cards | `/hermes`, `/growth-audit` (partly) |

"Dreaming" is read as nightly memory consolidation. Claude Code's docs describe auto memory and
per-subagent memory, but no built-in dreaming, so it's our own nightly job.

## Per agent

| Agent | Tools (MCP and CLI) | Memory folder | When it runs |
|---|---|---|---|
| System | Systemix MCP · studio rules/score · 21st check · Figma (optional) | `design/` | every PR + nightly audit |
| Product | 21st canvas · Claude Design · Mobbin | `design/briefs/` | when a brief opens |
| Research | web search · Mobbin · Gmail + Calendar · Notion (needs sign-in) | `docs/discovery/` | daily watch + weekly synthesis |
| Growth | PostHog · Vercel · Systemix MCP experiments | `experiments/` | daily loop |
| GTM | Postiz (LinkedIn, X) · Slack · Higgsfield | `gtm/content/` | daily 07:00 draft |
| Engineering | Claude Code · GitHub · Vercel · CI | the code + PRs | on an approved brief |
| Orchestrator | studio `loops` · HITL queue · `/mission` · scheduled tasks | `studio/.state/` | hourly at most + nightly dreaming |

## Runtime options

| Option | For | Against | Use it for |
|---|---|---|---|
| Claude Code scheduled tasks (cloud) | repo + connectors, no server | hourly minimum, research preview, belongs to one user's account | **the fleet now** |
| GitHub Actions + `claude -p` | already wired | needs `ANTHROPIC_API_KEY`, billed per token | CI jobs (UI reviewer on PRs) |
| Claude Tag (Slack) | talk to the fleet, rule in a thread, hourly routines, draft PRs | Team or Enterprise plan only | the founder's chat surface, later |
| Agent SDK, hosted | runs customers' fleets | a key, a server, billing | the paid product, after launch |
| OpenBot | A2UI canvas host | Docker + separate licence | not now (engine spike) |

Sources (read 2026-12-26): code.claude.com/docs/en/routines.md, code.claude.com/docs/en/sub-agents.md,
code.claude.com/docs/en/memory.md, claude.com/docs/claude-tag/overview.md and its proactivity and
admin setup pages.

## Open questions

1. Is Systemix on a Team plan? Claude Tag needs Team or Enterprise.
2. Is "dreamix" nightly memory consolidation, or something else?
3. Who adds the Anthropic API key for the GitHub Actions jobs?
