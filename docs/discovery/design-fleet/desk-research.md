# Desk research: the market for a design agent fleet (2026-12-18)

Gathered by web search. Most claims rest on search summaries of primary pages; a few sites
(figma.com, langchain.com) could not be opened from the research session. Figures from a vendor
or a third party are marked as such; "unverified" means not confirmed at the source.

## 1. AI design agents on sale today

- **Inside the canvases:**
  - Figma's agent draws on AI credits; a third party reports it left beta on 6 Oct 2026 (unverified).
  - Claude Design (Anthropic Labs, 17 Apr 2026) is included in paid Claude plans.
  - Google Stitch is free in Labs (unverified).
  - Adobe (MAX, 10 Nov 2026) is spreading a Creative Agent across its apps, and previewed a
    Creative Cloud MCP that lets other agents drive them.
- **Prompt-to-UI:** Magic Patterns (agent mode, design systems, MCP, GitHub sync; tiers since
  1 Mar 2026), v0 (credits plus seats), Lovable (about $400M ARR reported early 2026).
- **Brand and creative:**
  - Lovart is a multi-agent design platform on credits.
  - LangChain Content Studio is an **open-source Slack design agent** (27 Oct 2026, Apache 2.0)
    with 35 skills, a design wiki and a brand pack; LangChain reports 3,000+ assets produced.
  - Linearity has a Slack agent.
- **UX research agents:** Listen Labs ($69M Series B, Jan 2026; an acquisition by Salesforce is
  reported, unverified) and Outset ($80M Series C reported). Their pricing is not published.
- **Teammate platforms:** Notion Custom Agents (credits), and Linear, where agents are workspace
  members and the human assignee keeps ownership.

**So what.** A single design agent is common, and one Slack design agent is free and open
source. Nearly everyone meters by credits. Research is a proven paid role.

## 2. "AI team" products: trust, pricing, results

- OpenAI Frontier (5 Feb 2026) runs "AI coworkers", with forward-deployed engineers attached.
- Microsoft Agent 365 (GA 1 May 2026) costs $15 per user per month, with no charge per agent;
  every agent belongs to a person.
- Relevance AI and Lindy meter by actions or seats plus credits.
- Pricing per outcome works where the outcome is countable: Fin charges $0.99 per resolved
  conversation (Salesforce bought Fin, closing 10 Sep 2026).
- Gartner (25 Jun 2025) predicts over 40% of agentic AI projects are cancelled by end-2027, for
  cost, unclear value and weak risk controls, and calls most "agent" vendors agent-washing.

**So what.** Trust is sold as governance: a named owner per agent, approval before publishing,
audit, a kill switch. Design needs a countable unit to price on (an approved asset, a merged UI
change, a closed decision).

## 3. The software-factory pattern, applied to design

- Agents carry tickets to merged code with human gates at "ready", "merge" and "release".
- Stripe reports 1,300+ agent PRs a week, every one human-reviewed.
- StrongDM runs with no human code review, driven by specs and scenarios.
- Critics note that factories stop measuring at the merge.
- Nobody sells a "design factory" by that name. The brief → variants → brand QA → approval →
  publish pipeline exists under other names (Typeface, Superside; Runway Ads holds every variant
  for approval).
- **What transfers to design:** gates, machine checks before human review (tokens, contrast,
  brand and copy rules), review routed by risk, approval pinned to an exact version.
- **What does not transfer:** pass/fail tests for taste, and measuring by CI. Whether a design
  worked needs live data.

**So what.** "A design line with human gates" is open as a frame. Check by machine what can be
checked, leave taste to people, and measure after the merge.

## 4. Channels and runtimes

- **Channels:**
  - Vercel's Chat SDK serves Slack, Teams, Google Chat, Discord, Telegram and WhatsApp from one
    bot. One WhatsApp adapter uses an unofficial API.
  - Slack has an MCP server and real-time search (GA 17 Feb 2026), and "Add to Slack" (20 Aug 2026).
  - Microsoft's Agents SDK covers Teams, Copilot, web, email and SMS, behind admin approval.
  - Composio offers 1,000+ tool integrations.
- **Runtimes:**
  - MCP and AGENTS.md moved to the Linux Foundation's Agentic AI Foundation (9 Dec 2025).
  - Agent Skills (SKILL.md) is an open standard that 70+ platforms use, including Codex, Cursor,
    GitHub Copilot and Claude Code. Skill folder paths still differ by tool.

**So what.** Being in every channel is cheap and is not a moat: don't build it yourself. A
preset written as SKILL.md files, AGENTS.md rules and MCP tools is portable across runtimes.
WhatsApp and Viber carry API and fee risk, so they come later. Selling into a company means
passing a Slack or Teams admin's review.

## 5. Where the value sits when everyone has an agent

- a16z argues that agents erode UI as a moat but make operational logic and context more
  valuable, and that services trade margin for stickiness.
- A Stanford-hosted paper (Jun 2026) ranks embedded expert judgement and taste highest among
  vertical-AI moats, then controlled automation with accountable humans.
- What commoditises: channels, generation, the base agent, plain prompt libraries.
- What stays: the customer's own context (design system, decisions, evidence), governance (who
  approves what), evals tuned to their product, and the services to install it.
- Designer trust in AI output was low in Figma's 2025 survey (32% trusted it).

**So what.** "A preset that took months to refine" is worth paying for only if it keeps getting
better on the buyer's own data, and if the buyer can rerun the evals that show it.

## 6. Creative work beyond UI

- **Video and ads:** Runway Agent and Runway Ads (with an approval hold); Higgsfield orchestrates
  35+ models (its customer claims are unaudited).
- **Brand and marketing:** Adobe Creative Agent and GenStudio, Lovart, LangChain Content Studio.
- **3D and motion:** no strong standalone agent products found (unverified).
- Every creative agent leans on a "brand pack" or brand memory. A design system is a structured
  brand memory, so a design-system wedge can extend into brand governance.

**So what.** Generating assets is crowded and led by the model owners. The gap is one set of
rules that every tool's agent obeys. Later the fleet can drive those tools (through their MCPs)
rather than replace them.

## Five open questions it raises

1. What countable outcome would we charge for?
2. Why pay for our preset over a free open-source design agent or Figma's built-in one, and can
   the buyer rerun an eval that shows the difference?
3. Who buys first? Each buyer needs different roles, channels and an approval path through IT.
4. Is the product the fleet, or the governance layer that any agent obeys?
5. How much of the revenue is services, and are we willing to run at services margins?

## Sources (dates as found; n.d. = date unverified)

- Figma agent leaves beta (FourWeekMBA, n.d.): https://fourweekmba.com/ai-figma-design-agent-leaves-beta-now-draws-ai-credits/
- Claude Design launch (TechCrunch, 17 Apr 2026): https://techcrunch.com/2026/04/17/anthropic-launches-claude-design-a-new-product-for-creating-quick-visuals/
- Adobe MAX 2026 (10 Nov 2026): https://news.adobe.com/news/2026/11/adobe-powers-new-era-of-creativity
- Magic Patterns plans (1 Mar 2026): https://www.magicpatterns.com/blog/new-plans-and-pricing
- LangChain design agent (Oct 2026): https://github.com/langchain-ai/design-agent
- Listen Labs Series B (VentureBeat, Jan 2026): https://venturebeat.com/technology/listen-labs-raises-usd69m-after-viral-billboard-hiring-stunt-to-scale-ai
- Notion Custom Agent pricing (2026): https://www.notion.com/help/custom-agent-pricing
- Linear agents (n.d.): https://linear.app/docs/agents-in-linear
- OpenAI Frontier (5 Feb 2026): https://openai.com/index/introducing-openai-frontier/
- Microsoft Agent 365 GA (2026): https://techcommunity.microsoft.com/discussions/agent-365-discussions/agent-365-will-be-generally-available-on-may-1-2026/4500380
- Fin pricing (vendor, 2026): https://fin.ai/learn/ai-agent-pricing-comparison
- Salesforce completes Fin acquisition (10 Sep 2026): https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/
- Gartner agentic AI prediction (25 Jun 2025): https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027
- Stripe Minions (2026): https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2
- StrongDM, via Stanford CodeX (8 Feb 2026): https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/
- Runway Agent (May 2026): https://runway.com/news/introducing-runway-agent
- Vercel Chat SDK adapters (n.d.): https://vercel.com/docs/chat-sdk/adapters
- Slack MCP and real-time search (17 Feb 2026): https://slack.com/intl/en-gb/blog/news/mcp-real-time-search-api-now-available
- Microsoft 365 Agents SDK publishing (n.d.): https://learn.microsoft.com/de-de/microsoft-365/agents-sdk/publish-agent
- Agentic AI Foundation (9 Dec 2025): https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation
- Agent Skills donated to AAIF (n.d.): https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation
- a16z, Is Software Losing Its Head? (n.d.): https://a16z.com/is-software-losing-its-head/
- a16z, Services-led growth (n.d.): https://a16z.com/services-led-growth/
- Defensible moats for vertical AI (Stanford-hosted, Jun 2026): https://law.stanford.edu/wp-content/uploads/2026/06/Defensible-Moats-for-Vertical-AI-Application-Companies-in-a-New-Competitive-Landscape.pdf
- Figma AI survey (TechRadar, 2025): https://www.techradar.com/nz/pro/figmas-latest-survey-shows-ai-is-not-yet-living-up-to-its-over-hyped-promise
- Software factories in practice (the founder's list, 17 Dec 2026): companies' own posts, e.g. https://runway.com/news/engineering/building-a-software-factory and https://vercel.com/blog/introducing-vercel-board
