// Engine spike: ask Cedar whether a principal may rule on a gate or call a tool.
// Entities come from the studio (who holds which role, what each gate waits on).
import { readFileSync } from "node:fs";
import { isAuthorized } from "@cedar-policy/cedar-wasm/nodejs";

const POLICIES = readFileSync(new URL("./gates.cedar", import.meta.url), "utf8");
const uid = (type, id) => ({ type, id });

/**
 * people: { name: [roles] }, agents: [names],
 * gates: { "G-001": { waitsOn: "reviewer", deputy?: name } },
 * tools: { rules_check: { risk: "read" }, apply_fix: { risk: "write", approver: "reviewer" } }
 */
export function entities({ people = {}, agents = [], gates = {}, tools = {} }) {
  return [
    ...Object.entries(people).map(([n, roles]) => ({ uid: uid("Person", n), attrs: { roles }, parents: [] })),
    ...agents.map((n) => ({ uid: uid("Agent", n), attrs: {}, parents: [] })),
    ...Object.entries(gates).map(([id, g]) => ({
      uid: uid("Gate", id),
      attrs: { waitsOn: g.waitsOn, ...(g.deputy ? { deputy: { __entity: uid("Person", g.deputy) } } : {}) },
      parents: [],
    })),
    ...Object.entries(tools).map(([n, t]) => ({ uid: uid("Tool", n), attrs: t, parents: [] })),
  ];
}

/** "allow" | "deny", plus the policy ids that decided it. Throws if Cedar can't evaluate. */
export function decide(world, principal, action, resource, context = {}) {
  const ctx = context.approvedBy ? { approvedBy: { __entity: context.approvedBy } } : {};
  const answer = isAuthorized({
    principal,
    action: uid("Action", action),
    resource,
    context: ctx,
    policies: { staticPolicies: POLICIES },
    entities: entities(world),
  });
  if (answer.type !== "success") throw new Error(answer.errors.map((e) => e.message).join("; "));
  return { decision: answer.response.decision, by: answer.response.diagnostics.reason };
}

export const person = (n) => uid("Person", n);
export const agent = (n) => uid("Agent", n);
export const gate = (id) => uid("Gate", id);
export const tool = (n) => uid("Tool", n);
