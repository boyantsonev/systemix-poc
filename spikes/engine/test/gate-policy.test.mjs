import { test } from "node:test";
import assert from "node:assert/strict";
import { decide, person, agent, gate, tool } from "../gate-policy.mjs";

// The studio's real roster today: solo, Boyan Tsonev holds every role; G-001 waits on the reviewer.
const world = {
  people: { "Boyan Tsonev": ["designer", "reviewer", "engineer", "product"], "A Co-founder": ["engineer"] },
  agents: ["ui-reviewer"],
  gates: { "G-001": { waitsOn: "reviewer" }, "G-002": { waitsOn: "product", deputy: "A Co-founder" } },
  tools: { rules_check: { risk: "read" }, apply_fix: { risk: "write", approver: "reviewer" } },
};
const d = (...a) => decide(world, ...a).decision;

test("the role holder rules on the gate", () => assert.equal(d(person("Boyan Tsonev"), "rule", gate("G-001")), "allow"));
test("a person without the role can't", () => assert.equal(d(person("A Co-founder"), "rule", gate("G-001")), "deny"));
test("the deputy can", () => assert.equal(d(person("A Co-founder"), "rule", gate("G-002")), "allow"));
test("an agent never rules", () => assert.equal(d(agent("ui-reviewer"), "rule", gate("G-001")), "deny"));
test("an agent calls read tools", () => assert.equal(d(agent("ui-reviewer"), "callTool", tool("rules_check")), "allow"));
test("a write tool without approval is denied", () => assert.equal(d(agent("ui-reviewer"), "callTool", tool("apply_fix")), "deny"));
test("a write tool approved by the reviewer is allowed", () =>
  assert.equal(d(agent("ui-reviewer"), "callTool", tool("apply_fix"), { approvedBy: person("Boyan Tsonev") }), "allow"));
test("approval from someone without the approver role is denied", () =>
  assert.equal(d(agent("ui-reviewer"), "callTool", tool("apply_fix"), { approvedBy: person("A Co-founder") }), "deny"));
test("an agent can't approve itself", () =>
  assert.equal(d(agent("ui-reviewer"), "callTool", tool("apply_fix"), { approvedBy: agent("ui-reviewer") }), "deny"));
