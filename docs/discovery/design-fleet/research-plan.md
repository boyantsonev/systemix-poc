# Research plan: 5 interviews with product teams that have no designer

## Objective

Learn whether product teams that ship UI with AI agents, and have no designer, feel the problem a
design fleet solves. Learn what they do today, what it costs them, who decides design, and what
they would pay for. Test the three offers: a free scored audit, a paid fleet they wire themselves,
and wiring done by a designer.

## What would change our plan

- **If** most teams say inconsistent UI is "fine for now" and nobody owns it → the pain is too weak;
  look at teams after a first designer leaves, or at agencies.
- **If** founders or PMs won't decide design gates, even with a recommendation → the gatekeeper
  model is wrong; the service (a remote design lead) moves to the centre.
- **If** they already use Figma's or a free agent and are happy → the "why pay" story fails; lead
  with the rerunnable evals and the safety core, or narrow the roles.
- **If** the audit report makes them ask "can you just fix it?" → the service is the product, and
  self-serve is the funnel.

## Who (screener)

All of these:

- A product company of 2–50 people that ships a web or mobile UI.
- No designer on staff, or one who left in the last year.
- Uses AI coding agents (Claude Code, Codex, Cursor, Copilot, Lovable, v0) to build UI.
- The person we talk to decides product or engineering (founder, PM, CTO, lead engineer).

Spread: at least 2 founders or PMs and at least 2 engineers; at least 1 team that has had a
designer before.

## Recruiting from zero (week 1)

1. **The landing page.** A "Talk to us about your UI" line on the Systemix page, next to the free
   audit, with three screener questions and a calendar link. The audit itself is the bait:
   anyone who runs it gets the interview invite.
2. **LinkedIn.** One post from the founder: "Shipping UI with AI agents and no designer? I'll
   audit your repo free in exchange for 30 minutes." (A draft is in `outreach.md`.)
3. **Communities.** Claude Code, Cursor and indie-hacker communities, with the same offer.
4. **Incentive.** The free audit, walked through live by a designer, plus the report.

Target: 15 screener answers to get 5 interviews in two weeks.

## The session (45 minutes, recorded with consent)

1. **Warm-up (5 min).** Who they are, what they ship, team size.
2. **Context (10 min).**
   - "Walk me through the last time you built a new screen. Who decided how it looks?"
   - "Where do the rules for how your product looks live today?" (Probe: in someone's head,
     a component library, nowhere.)
   - "What do your AI agents get wrong about UI?"
3. **Deep dive (15 min).**
   - "Tell me about a time the UI came out inconsistent or wrong. What did it cost you?"
     (Probe: rework hours, a lost user, a launch delay.)
   - "Have you tried to fix it? With what? Why did that stop?"
   - "If a design call had to be made today, who would make it? How sure would they be?"
4. **Reaction (10 min).** Run the free audit on their repo live (or show a sample on their stack).
   Then show the one-page fleet concept: the four roles and the gates.
   - "What would you trust it to do alone? What never?"
   - "What would it have to show you before you paid for it?"
   - "Would you rather wire it yourself or have a designer do it? Why?"
5. **Wrap-up (5 min).** "What did I not ask that I should have?" Permission to follow up.

Not asked: "Would you use this?" or "How much would you pay?" in the abstract. We ask about past
behaviour and real money already spent (freelancers, agencies, tools).

## Analysis

- Notes per interview in `interviews/I-01.md` … `I-05.md`: quotes, the job, the pain and its cost,
  workarounds, the gatekeeper, the reaction to each offer.
- Affinity map across the five, then jobs to be done (the job the team "hires" design for).
- Output: `synthesis.md` with themes, the evidence per hypothesis in `define.md`, and a go,
  change or stop call for each.

## Timeline

| Week | Work |
|---|---|
| 1 | Screener, landing line, LinkedIn post, communities |
| 2–3 | 5 interviews, notes the same day |
| 3 | Synthesis, then Define |
