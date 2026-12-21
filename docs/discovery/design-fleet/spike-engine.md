# Spike, part 2: the engine

Run on 2026-12-21. Question: can the fleet's first role, the UI reviewer, run on OpenBot + A2UI +
MCP, with a person ruling at the gate? Code: `spikes/engine/` (16 tests, `npm test` there).

## Verdict in one line

**The contract works; the platform could not be run here.** Everything Systemix owns (the studio
as an MCP server, the reviewer, the Cedar gate rule, the A2UI verdict surface, the AG-UI
endpoint) runs and is tested. OpenBot itself needs Docker, Postgres and CopilotKit Intelligence,
none of which this environment has. Connecting the endpoint to a running OpenBot is the next step,
on the founder's machine.

## What was built and what it showed

| Piece | File | Result |
|---|---|---|
| The studio as an MCP server | `studio-mcp.mjs` | Zero dependencies, stdio. Three read tools: `rules_check`, `score`, `loops_status`. **Ruling on a gate is not a tool**, so a connected agent can check and report but never approve. Paths outside the repo are refused. |
| The UI reviewer | `reviewer.mjs`, `reviewer-prompt.md` | A Claude Code session (Sonnet) whose only tools are those three. On the landing it found the 43 T4 flags, linked them to G-001 and proposed one fix for a person to approve. **4 turns, 4–8 s, $0.06–0.08 per review** at list price, over four runs. Uses the Claude Code login, no API key. |
| The gate rule in Cedar | `gates.cedar`, `gate-policy.mjs` | 9 tests: the role holder rules; the deputy rules; a person without the role can't; **an agent never rules**; read tools are free; a write tool needs approval from a person who holds its approver role, and an agent can't approve itself. |
| The verdict as A2UI 1.0 | `a2ui-verdict.mjs` | Built in the basic catalog and **validated against Google's own v1.0 schemas** (vendored in `a2ui-schema/`, Apache 2.0). The check caught a real bug on its first run: component ids can't contain hyphens. Approve / rework / drop buttons send a `rule` event with the gate and ruling. A plain-text version goes with it for Slack, Teams or email. |
| The AG-UI endpoint | `server.mjs` | Every event is checked against AG-UI's own schema before it's sent. When the host offers OpenBot's `render_ui` tool, it draws through that tool in OpenBot's catalog; otherwise it sends the surface as an activity. A `rule` button press is checked with Cedar against the person the host names, and only reported: it writes nothing. A live run took about 5 s and $0.06. |

## What reading OpenBot showed (from its repo, MIT, read only)

- **Running it needs a lot.** The API server, worker and bots' computers ship only as Docker
  images. It needs Postgres (no SQLite option), object storage, and **CopilotKit Intelligence,
  which is separately licensed**. Locally that's free (a 30-day local licence you renew); production
  needs a paid licence or "OpenBot for Business". The licence of the server images isn't stated.
- **A bot is any AG-UI endpoint**: "Bring your own agent", an address and a key sent as
  `Authorization`. `server.mjs` follows that contract. A bot connected this way must use an
  **Anthropic API key**: OpenBot's own Claude harness refuses a Claude plan login for a shared bot.
  So the per-review cost above becomes real API spend.
- **MCP tools are OpenBot's to govern.** You add a custom MCP server as an OpenBot app, and its
  Claude adapter strips any other MCP servers. So the studio MCP would be registered in OpenBot,
  not bundled inside the bot, and an agent's own internal tools skip OpenBot's approvals.
- **Its Cedar is narrower than ours.** OpenBot uses Cedar for boundaries on what a bot may do
  (principal = the bot, resource = the organisation). Ask-first approvals are a separate setting
  per bot and tool, and whoever is in the conversation answers. **There is no "only the role holder
  approves" rule**, which is the studio's whole gate model. That rule stays ours (`gates.cedar`),
  enforced in the studio, not in OpenBot.
- **A2UI is real but the catalog is theirs.** OpenBot renders A2UI 1.0 through CopilotKit's
  renderer, with its own catalog (`openbot/ui@1`) defined in its app code. **There's no way to
  bring your own design-system catalog without changing OpenBot's app.** So "render with the
  client's own components" isn't available on OpenBot today.
- **Slack and Teams** run through OpenTag, are team edition only, and in early access. What
  happens to an A2UI surface there wasn't confirmed, which is why the text version exists.

## What it means for the architecture

1. **Keep what we own portable.** The MCP server, the Cedar gate rule, the reviewer and the A2UI
   surface don't depend on OpenBot. The AG-UI endpoint is the only joint. Any AG-UI host
   (OpenBot, CopilotKit, our own `/mission` canvas) can call it.
2. **OpenBot is a host, not the engine.** It gives channels, threads and approval cards. It
   doesn't give the role-based gates, and it adds a separate paid licence and an API-key bill. For
   a solo founder or a team of 2–3, that's a lot to run before the first sale.
3. **The cheaper first host is our own canvas.** `/mission` already rules gates through the
   studio. Next step there: have it call `server.mjs` and render the A2UI surface on the canvas.
   That proves A2UI inside the founder's own app before paying for a platform.
4. **The studio's MCP server should graduate** from `spikes/` into `product-studio/` (a
   `product-studio mcp` command), since every host needs it.

## Not done

- Connecting `server.mjs` to a running OpenBot (needs Docker, Postgres, an Intelligence licence
  and an API key, on the founder's machine). The steps are in OpenBot's README, "Run from source".
- An A2UI renderer: the surface is valid against the schemas, but no renderer has drawn it yet.
- The one write tool (`apply_fix`) exists only as a Cedar test. No agent writes code in this spike.
- Recording a ruling from the A2UI button. Today it reports the `loops gate` command; `/mission`
  is where a ruling is actually recorded.

## Rerun it

```
cd spikes/engine && npm install && npm test        # 16 tests, free (uses the saved verdict)
node spikes/engine/server.mjs                      # live: POST a run to localhost:4300
```
