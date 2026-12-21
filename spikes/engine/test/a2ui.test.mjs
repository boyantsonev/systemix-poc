import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { verdictSurface, validate } from "../a2ui-verdict.mjs";

const { verdict } = JSON.parse(readFileSync(new URL("../samples/landing-verdict.json", import.meta.url)));

test("the verdict surface is valid A2UI 1.0 in the basic catalog, with and without a gate", () => {
  assert.deepEqual(validate(verdictSurface(verdict, { gate: "G-001" })), []);
  assert.deepEqual(validate(verdictSurface({ ...verdict, flags: [], questions: [], proposal: null })), []);
});
test("the validator catches a component outside the catalog and a missing child", () => {
  const bad = [{ version: "1.0", updateComponents: { surfaceId: "s", components: [{ id: "root", component: "Column", children: ["gone"] }, { id: "x", component: "Banana" }] } }];
  const errors = validate(bad);
  assert.ok(errors.some((e) => e.includes("Banana")));
  assert.ok(errors.some((e) => e.includes("missing gone")));
});
test("the rule buttons send the gate and ruling, never an approval of their own", () => {
  const comps = verdictSurface(verdict, { gate: "G-001" })[1].updateComponents.components;
  const approve = comps.find((c) => c.id === "rule_approve");
  assert.deepEqual(approve.action, { event: { name: "rule", context: { gate: "G-001", ruling: "approve" } } });
});
