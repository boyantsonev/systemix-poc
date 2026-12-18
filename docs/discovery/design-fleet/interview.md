# Founder interview

The founder's answers, in his words where he gave them, with what each means for the discovery.

## Round 1 (2026-12-18)

| Question | Answer | What it means |
|---|---|---|
| Who is the first buyer in the first 6 months? (product teams without a designer, in-house design teams, agencies, solo designers) | "All of them?" | Not settled. A first buyer decides the roles, channels, price and the approval path through IT, so Define needs one. Round 2 asks it again with evidence. |
| What do they think they are buying? | **A trained team, ready**: the preset itself (roles, skills, rules, evals, guardrails) that took months to tune | The product is the preset. It has to beat free agents (an open-source Slack design agent, Figma's built-in agent) on something a buyer can see and rerun. |
| Where does the first version's work stop? | **Product/UI design only** | Design systems, UI review, UX writing, prototypes in code. Brand and creative come later, through the same rules. |
| Where do people talk to the fleet? | **All four**: Slack first then others, any channel, inside the coding agent, inside their tools (Linear, Notion, Figma) | Channels are cheap now (one SDK covers Slack, Teams, Discord, WhatsApp), so being everywhere is affordable. They don't differentiate, so they shouldn't take the build time. |

## Round 2 (2026-12-18)

| Question | Answer | What it means |
|---|---|---|
| If one buyer could pay in 3 months, who? | **A product team with no designer** | The fleet stands in for the missing designer. It must make good design calls on its own, and a non-designer must be able to approve them. |
| What do months of refinement buy that free agents don't? | **Proven quality you can rerun, safe to let loose, and it knows our product.** Upsell: "wiring the AI-native design system", from **1 month for smaller products to 3–6 months for bigger ones** | Three proofs a buyer can check: evals they rerun on their own product, the safety core (approvals by risk, guards, audit, kill switch), and memory of their system and decisions. The founder's wiring is the human setup the fleet runs on. |
| What is the price tied to? | **Freemium**: a free audit; paid "wire it yourself"; and the founder's own wiring for the client (training the design system with rules and the rest) | Three tiers. **Free**: the audit. **Paid self-serve**: the fleet and the tools to wire it yourself. **Service**: the founder wires it, 1–6 months by product size. The free audit has to lead to one of the other two. |
| The fleet, or the rules layer any agent obeys? | **Both, fleet first** | Sell the fleet now. Keep its rules, approvals and control room open for other agents (Figma's, the buyer's own) later. That is the defensible part. |

**The shape so far.** A team that ships UI with AI agents but has no designer gets a trained
design fleet in the channels it already uses. A free audit shows what's wrong. They can wire the
fleet into their product themselves (paid), or have a designer wire it (the founder's service). The
fleet comes first; its rules and approvals become the layer every agent obeys.

**Tension to resolve in Define.** A team with no designer has nobody to approve design gates. Who
rules at a gate in that team: the founder or PM, the lead engineer, the founder's studio as a
remote design lead, or the fleet itself for low-risk calls?

## Round 3 (2026-12-18)

| Question | Answer | What it means |
|---|---|---|
| Which roles can the first fleet not ship without? | **All four**: design system steward, UI reviewer, prototyper, UX writer + researcher | Four roles in v1. The fleet needs one orchestrator that routes work between them and holds the gates, so a team talks to one front door, not four agents. |
| Who decides at a gate in a team with no designer? | **The founder or PM** | Every gate must be decidable by a non-designer: plain words, a recommendation, the evidence, and what happens if they pick wrong. That becomes a rule for every role. |
| What does the free audit give? | **A scored report**: a readiness score and the top problems, from their own repo, in minutes | The `check --score` and audit commands are already most of it. The report's job is to make the two paid tiers the obvious next step. |
| How many teams can be interviewed this month? Is Case A usable publicly? | **None yet** | Recruiting is the first job of Discover. Case A stays internal until its permission is settled: use it as our evidence, not as a public proof story. |
