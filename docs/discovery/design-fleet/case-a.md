# Case A: one refined Slack design agent at a product company

Case A is a client's design agent, studied with the founder's permission for its method and
numbers. Its company, people, brand and links stay out of this repo.

## What it is

A design agent that lives in Slack for one product team. A small always-listening program
(about 4,800 lines of TypeScript) turns each message meant for it into one headless Claude Code
run, checks what the run wrote, and posts a short reply. "The model judges; code enforces."

## The numbers (30 Nov to 10 Dec 2026)

| Measure | Value |
|---|---|
| Messages handled | 161 (120 done, 31 busy then retried, 8 stopped at the agent cap, 2 failed) |
| Replies | 109, median 17 seconds, median $0.29, 1 in 10 over $1.98; $71 in total |
| Write runs (builds in a design loop) | 15, about 6 minutes and $4 each; $57 in total |
| Notes saved to its second brain | 69 |
| Outgoing messages withheld by its privacy filter | 0 |
| Outside adversarial review (bar 85) | 86 for answers; write runs 68 at the last round, still a trial |
| Tests | 389 across 47 files, offline in seconds |

## The pattern underneath (what is reusable)

1. **Route, then run.** A listener decides whether a message is for the agent (its names, DMs,
   replies in its threads; other agents must name it first and are capped at 3 turns, 12 for an
   interview). Each Slack thread gets its own Claude session.
2. **Least tools per job.** Three kinds of run: answer (read-only), artifact (list and copy
   only), write (one record and its own canvases, under a $15 and 60-minute cap). Hooks outside
   the model gate every write; a privacy filter checks text in and out.
3. **Approvals by risk.** An approver's own request is the go-ahead for undoable work; anything
   else is shown as "Shall I go ahead? I'll: …" and waits. A "yes, but", an emoji or a bot's yes
   never counts. Anyone can say stop; one command stops everything.
4. **Start from what the team knows.** Its own notes (one per thread), the code, the design
   system's rules with IDs, the team's skills (the same plugin people use in their own Claude),
   read-only Notion and Linear. It only ever reads the team's sources.
5. **Short replies, detail in a file, a next step.** 45 words aimed, 60 maximum, enforced in code;
   longer detail goes in an attached file.
6. **It learns, a person approves.** Approvers' corrections are kept and read by every run; a
   weekday evening review of its own day proposes practices and skill changes for a person to
   approve.
7. **A control room.** One page: a decision queue for people first (options and a
   recommendation), a numbered build track with "done when", checks with pass, fail or
   incomplete and their evidence, and an activity log. "Agents write here; people decide here."

## Lessons it left (the reusable rules)

- Cap loops, not conversations. Know what your reader can open (agents can't open Slack files).
- A thin brief is a cue to lead, not a gate. Read before you ask.
- Put format rules last, and enforce them in code.
- Log each run's own cost. Start fresh when a session grows past a size.
- Approve by risk, and always echo back what was understood.
- Build on the real thing (the real prototype, the real design system), not hand-drawn screens.
- Presence needs an always-on host: it goes silent when its laptop sleeps.

## What it means for Systemix

- One well-refined agent already earns its keep: replies cost cents and arrive in seconds, and
  the hard part was not the model but routing, guards, approvals, memory and the evals.
- Most of its settings are still typed into its code (owner, names, approvers, paths, the privacy
  filter's local formats). Turning it into a product starts with one settings file per instance.
  That settings file is, in effect, the "preset".
- Its safety core was the expensive part (seven review rounds). That is the asset a fleet would
  reuse, and the part a buyer can't easily copy from a free open-source agent.
