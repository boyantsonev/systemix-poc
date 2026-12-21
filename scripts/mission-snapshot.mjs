#!/usr/bin/env node
// Systemix's mission control data: its own journey, four signal lenses and the open decisions,
// built from what this repo can prove today. The /mission canvas reads the JSON this writes, and
// reruns it after each ruling. Anything that is not connected says so; nothing is invented.
//   node scripts/mission-snapshot.mjs   writes src/lib/mission/snapshot.json
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/lib/mission/snapshot.json");
const RULINGS = join(ROOT, "studio/.state/mission-rulings.json");
const studio = (...args) =>
  JSON.parse(
    execFileSync("node", [join(ROOT, "product-studio/bin/product-studio.js"), ...args, "--json"], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }),
  );

// The journey, in the order the funnel registry (src/lib/analytics/funnel.ts) names its events.
const steps = [
  { id: "visit", label: "Visit", event: "$pageview", page: "/" },
  { id: "read", label: "Read the page", event: "section_viewed", page: "/" },
  { id: "install", label: "Install the plugin", event: "install_command_copied", page: "/#install" },
  { id: "talk", label: "Ask for a call", event: "discovery_call_requested", page: "/#talk" },
  { id: "setup", label: "Ask for setup", event: "setup_requested", page: "/#pricing" },
  { id: "paid", label: "Pay", event: null, page: null },
];

// Analytics: the PostHog project this session can read holds none of the site's events
// (checked 2026-12-21). Counts stay null until the site's own project is connected.
const analytics = {
  status: "not connected",
  why: "The PostHog project this session can read has none of the site's events. Connect the getsystemix project to fill the counts.",
  counts: Object.fromEntries(steps.map((s) => [s.id, null])),
};

// Design-system health: the studio's score and the landing rules check, run now.
const score = studio("score", "src");
const check = studio(
  "rules", "check", "src/components/landing", "src/lib/landing", "src/app/page.tsx", "--surface", "marketing",
);
const byRule = {};
for (const f of check.findings ?? []) byRule[f.id] = (byRule[f.id] ?? 0) + 1;
const health = {
  status: "live",
  score: score.score,
  band: score.band,
  dimensions: score.dimensions.map((d) => ({ id: d.id, name: d.name, score: d.score })),
  landing: { result: check.result, blocks: check.blocks, flags: check.flags, byRule },
};

// Customer feedback: interview notes land in docs/discovery/design-fleet/interviews/.
const interviewsDir = join(ROOT, "docs/discovery/design-fleet/interviews");
const done = existsSync(interviewsDir) ? readdirSync(interviewsDir).filter((f) => f.endsWith(".md")).length : 0;
const feedback = {
  status: done ? "live" : "empty",
  interviews: { done, target: 5 },
  why: done ? null : "No interviews yet. Recruiting starts with the landing's call line and the LinkedIn post.",
};

// Competitor watch: the scout is not built. Seeded from the dated desk research, labelled as such.
const competitors = {
  status: "seeded",
  source: "docs/discovery/design-fleet/desk-research.md (desk research, 2026-12-18)",
  items: [
    { name: "LangChain Content Studio", date: "2026-10-27", note: "Open-source Slack design agent, 35 skills, a brand pack.", step: "visit" },
    { name: "Claude Design", date: "2026-04-17", note: "Included in paid Claude plans.", step: "visit" },
    { name: "Adobe Creative Agent + Creative Cloud MCP", date: "2026-11-10", note: "Other agents can drive Adobe's apps.", step: "install" },
    { name: "Magic Patterns", date: "2026-03-01", note: "Agent mode, design systems, MCP, GitHub sync.", step: "install" },
    { name: "Listen Labs", date: "2026-01", note: "$69M Series B for AI user research; pricing not published.", step: "talk" },
  ],
};

// The open decisions, each pinned to the step it moves. A person rules on every one.
// Gates come from the studio's goals: a ruling there is `loops gate`, recorded in decisions.md.
// Tasks are the founder's own to-dos; a ruling on one lands in studio/.state/mission-rulings.json.
const GOAL_STEP = { "G-001": "read" };
const gates = studio("loops", "status").goals
  .filter((g) => g.status === "open" && g.waitsOn)
  .map((g) => ({
    id: g.id,
    kind: "gate",
    title: `${g.id}: ${g.title}`,
    ask: `Rule on the ${g.step} gate: approve, rework or drop.`,
    evidence:
      g.id === "G-001"
        ? `${byRule.T4 ?? 0} T4 flags on the landing today.`
        : `Waits on the ${g.waitsOn.role}.`,
    step: GOAL_STEP[g.id] ?? null,
    by: g.waitsOn.holder,
    role: g.waitsOn.role,
    last: g.lastRuling ?? null,
    link: g.id === "G-001" ? "https://github.com/boyantsonev/systemix-poc/issues/139" : undefined,
  }));
let taskRulings = {};
try {
  taskRulings = JSON.parse(readFileSync(RULINGS, "utf8"));
} catch {}
const tasks = [
  {
    id: "posthog",
    title: "Connect the site's PostHog",
    ask: "Give this workspace read access to the getsystemix PostHog project.",
    evidence: "The analytics lens is empty: no funnel counts on any step.",
    step: "visit",
  },
  {
    id: "linkedin",
    title: "Post the recruiting note",
    ask: "Publish the LinkedIn draft in outreach.md.",
    evidence: `${done} of 5 interviews; the call line is the only other recruiting path.`,
    step: "talk",
  },
  {
    id: "case-a",
    title: "Ask Case A for permission",
    ask: "Can its numbers be quoted, anonymised, on the page?",
    evidence: "The page has no proof from a real team yet.",
    step: "setup",
  },
  {
    id: "openbot",
    title: "Confirm the engine",
    ask: "Is CopilotKit's OpenBot the one you meant?",
    evidence: "The engine spike ran without it: OpenBot needs Docker and a separate Intelligence licence.",
    step: null,
  },
].map((t) => ({ ...t, kind: "task", ruling: taskRulings[t.id] ?? null }));
const decisions = [...gates, ...tasks];

const snapshot = {
  version: 1,
  generated: new Date().toISOString().slice(0, 10),
  product: "Systemix",
  steps,
  lenses: { analytics, health, feedback, competitors },
  decisions,
};

// The same data as an A2UI-shaped surface: one component per node, bound to the data model.
// It follows A2UI v1's split of components and data; it is not validated against a catalog.
snapshot.a2ui = {
  surfaceId: "mission",
  catalog: "systemix.mission/v0",
  components: [
    ...steps.map((s, i) => ({ id: `step-${s.id}`, component: "JourneyStep", order: i, data: `/steps/${i}` })),
    ...decisions.map((d, i) => ({
      id: `card-${d.id}`,
      component: "DecisionCard",
      anchor: d.step ? `step-${d.step}` : null,
      data: `/decisions/${i}`,
      actions: ["approve", "rework", "drop"],
    })),
  ],
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(snapshot, null, 2) + "\n");
console.info(`wrote ${OUT.replace(ROOT + "/", "")}: ${steps.length} steps, ${decisions.length} decisions, score ${health.score}`);
