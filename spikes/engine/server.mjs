#!/usr/bin/env node
// Engine spike: the UI reviewer as an AG-UI endpoint, the contract OpenBot ("bring your own
// agent") and other AG-UI hosts call. One POST is one run, streamed back as server-sent events.
//   node spikes/engine/server.mjs [--port 4300] [--sample]
// --sample answers with the saved landing verdict instead of running Claude (free, for tests).
// BOT_KEY, if set, must arrive as "Authorization: Bearer <BOT_KEY>", as OpenBot sends it.
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { EventType } from "@ag-ui/core";
import { EventSchemas } from "@ag-ui/core/schemas";
import { review, sample } from "./reviewer.mjs";
import { verdictSurface, verdictText, validate } from "./a2ui-verdict.mjs";
import { decide, person, gate as gateUid } from "./gate-policy.mjs";

const arg = (k, d) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] ?? d : d);
const PORT = Number(arg("--port", 4300));
const SAMPLE = process.argv.includes("--sample");
const KEY = process.env.BOT_KEY;

// The studio's roster today (solo). A real host passes the signed-in person; never the agent.
const WORLD = {
  people: { "Boyan Tsonev": ["designer", "reviewer", "engineer", "product"] },
  agents: ["ui-reviewer"],
  gates: { "G-001": { waitsOn: "reviewer" } },
  tools: {},
};

const lastUserText = (input) =>
  [...(input.messages ?? [])].reverse().find((m) => m.role === "user")?.content?.toString() ?? "";

// Paths named in the request ("review src/components/landing"), else the landing page.
const pathsFrom = (text) => {
  const found = text.match(/\b(?:src|app|components|packages)\/[\w./-]+/g) ?? [];
  return found.length ? [...new Set(found.map((p) => p.replace(/[.,]$/, "")))] : ["src/components/landing", "src/app/page.tsx"];
};

async function run(input, emit) {
  const threadId = input.threadId ?? randomUUID();
  const runId = input.runId ?? randomUUID();
  emit({ type: EventType.RUN_STARTED, threadId, runId });
  const say = (text) => {
    const messageId = randomUUID();
    emit({ type: EventType.TEXT_MESSAGE_START, messageId, role: "assistant" });
    emit({ type: EventType.TEXT_MESSAGE_CONTENT, messageId, delta: text });
    emit({ type: EventType.TEXT_MESSAGE_END, messageId });
  };

  // A button on the surface sends { name: "rule", context: { gate, ruling } }. The host must say
  // who pressed it; Cedar decides. The spike reports the decision and does not write the gate.
  const action = input.forwardedProps?.action;
  if (action?.name === "rule") {
    const { gate, ruling } = action.context ?? {};
    const by = input.forwardedProps?.person;
    if (!by) say(`No person on this request, so nothing is ruled. ${gate} waits on a person.`);
    else {
      const { decision } = decide(WORLD, person(by), "rule", gateUid(gate));
      say(
        decision === "allow"
          ? `Cedar allows ${by} to rule on ${gate}. To record it: product-studio loops gate ${gate} ${ruling} --by "${by}"`
          : `Cedar refuses: ${by} doesn't hold the role ${gate} waits on.`,
      );
    }
    emit({ type: EventType.RUN_FINISHED, threadId, runId });
    return;
  }

  const paths = pathsFrom(lastUserText(input));
  emit({ type: EventType.STEP_STARTED, stepName: "ui-review" });
  const { verdict, run: cost } = SAMPLE ? sample() : await review({ paths, surface: paths.some((p) => p.includes("landing") || p.endsWith("page.tsx")) ? "marketing" : "product" });
  emit({ type: EventType.STEP_FINISHED, stepName: "ui-review" });

  const gate = /G-\d{3}/.exec(JSON.stringify(verdict))?.[0] ?? null;
  const hostDraws = (input.tools ?? []).some((t) => t.name === "render_ui");
  // OpenBot draws with its own catalog; the basic catalog is for other A2UI renderers.
  const operations = verdictSurface(verdict, { gate, catalogId: hostDraws ? "openbot/ui@1" : undefined });
  const problems = validate(verdictSurface(verdict, { gate }));
  if (problems.length) throw new Error(`Invalid A2UI: ${problems.join("; ")}`);

  if (hostDraws) {
    const toolCallId = randomUUID();
    emit({ type: EventType.TOOL_CALL_START, toolCallId, toolCallName: "render_ui" });
    emit({ type: EventType.TOOL_CALL_ARGS, toolCallId, delta: JSON.stringify({ target: "chat", operations }) });
    emit({ type: EventType.TOOL_CALL_END, toolCallId });
  } else {
    emit({ type: EventType.ACTIVITY_SNAPSHOT, messageId: randomUUID(), activityType: "a2ui-surface", content: { operations } });
  }
  say(verdictText(verdict, { gate }));
  emit({ type: EventType.CUSTOM, name: "run-cost", value: cost });
  emit({ type: EventType.RUN_FINISHED, threadId, runId });
}

export const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") return res.end("ok");
  if (req.method === "GET" && req.url === "/capabilities")
    return res.setHeader("content-type", "application/json").end(JSON.stringify({ identity: { name: "UI reviewer" } }));
  if (req.method !== "POST") return res.writeHead(405).end();
  if (KEY && req.headers.authorization !== `Bearer ${KEY}`) return res.writeHead(401).end();
  let body = "";
  for await (const chunk of req) body += chunk;
  let input;
  try {
    input = JSON.parse(body || "{}");
  } catch {
    return res.writeHead(400).end("Expected JSON");
  }
  res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
  // Every event is checked against AG-UI's own schema before it is sent.
  const emit = (e) => res.write(`data: ${JSON.stringify(EventSchemas.parse(e))}\n\n`);
  try {
    await run(input, emit);
  } catch (e) {
    emit({ type: EventType.RUN_ERROR, message: e.message });
  }
  res.end();
});

if (import.meta.url === `file://${process.argv[1]}`) server.listen(PORT, () => console.info(`UI reviewer on http://localhost:${PORT}`));
