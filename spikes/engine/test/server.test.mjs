import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { EventSchemas } from "@ag-ui/core/schemas";

process.argv.push("--sample");
const { server } = await import("../server.mjs");
let url;
before(() => new Promise((ok) => server.listen(0, () => ok((url = `http://localhost:${server.address().port}`)))));
after(() => server.close());

const runOnce = async (input) => {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input) });
  const text = await res.text();
  return text.split("\n\n").filter(Boolean).map((l) => EventSchemas.parse(JSON.parse(l.replace(/^data: /, ""))));
};

test("a run streams valid AG-UI events with an A2UI surface and a text fallback", async () => {
  const events = await runOnce({ threadId: "t", runId: "r", messages: [{ id: "1", role: "user", content: "review src/components/landing" }] });
  const types = events.map((e) => e.type);
  assert.equal(types[0], "RUN_STARTED");
  assert.equal(types.at(-1), "RUN_FINISHED");
  const surface = events.find((e) => e.type === "ACTIVITY_SNAPSHOT");
  assert.equal(surface.content.operations[0].createSurface.catalogId, "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json");
  assert.match(events.find((e) => e.type === "TEXT_MESSAGE_CONTENT").delta, /UI review: pass with flags/);
});

test("with OpenBot's render_ui tool offered, it draws through the tool in OpenBot's catalog", async () => {
  const events = await runOnce({ messages: [], tools: [{ name: "render_ui", description: "", parameters: {} }] });
  const start = events.find((e) => e.type === "TOOL_CALL_START");
  assert.equal(start.toolCallName, "render_ui");
  const args = JSON.parse(events.find((e) => e.type === "TOOL_CALL_ARGS").delta);
  assert.equal(args.target, "chat");
  assert.equal(args.operations[0].createSurface.catalogId, "openbot/ui@1");
  assert.ok(!events.some((e) => e.type === "ACTIVITY_SNAPSHOT"));
});

test("a rule button from the role holder is allowed by Cedar, and nothing is written", async () => {
  const events = await runOnce({ forwardedProps: { action: { name: "rule", context: { gate: "G-001", ruling: "approve" } }, person: "Boyan Tsonev" } });
  assert.match(events.find((e) => e.type === "TEXT_MESSAGE_CONTENT").delta, /Cedar allows Boyan Tsonev/);
});

test("a rule button with no person, or the wrong one, rules nothing", async () => {
  const none = await runOnce({ forwardedProps: { action: { name: "rule", context: { gate: "G-001", ruling: "approve" } } } });
  assert.match(none.find((e) => e.type === "TEXT_MESSAGE_CONTENT").delta, /nothing is ruled/);
  const wrong = await runOnce({ forwardedProps: { action: { name: "rule", context: { gate: "G-001", ruling: "approve" } }, person: "ui-reviewer" } });
  assert.match(wrong.find((e) => e.type === "TEXT_MESSAGE_CONTENT").delta, /Cedar refuses/);
});
