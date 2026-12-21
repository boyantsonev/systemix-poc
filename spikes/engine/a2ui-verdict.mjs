// Engine spike: the UI reviewer's verdict as an A2UI 1.0 surface, in the basic catalog.
// The approve / rework / drop buttons send a "rule" event. The agent can't act on it:
// the endpoint checks it with Cedar as a person's ruling (gate-policy.mjs).
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";

export const BASIC = "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json";
const V = "1.0";

/** A verdict (see samples/landing-verdict.json) → the A2UI messages that draw it. */
export function verdictSurface(verdict, { surfaceId = "ui_review", gate = null, catalogId = BASIC } = {}) {
  const text = (id, t, variant) => ({ id, component: "Text", text: t, ...(variant ? { variant } : {}) });
  const flags = verdict.flags ?? [];
  const blocks = verdict.blocks ?? [];
  const questions = verdict.questions ?? [];
  const items = [
    ...blocks.map((b, i) => text(`block_${i}`, `**Block ${b.rule}** · ${b.file}:${b.line} · ${b.why}`)),
    ...flags.map((f, i) => text(`flag_${i}`, `**Flag ${f.rule}** · ${f.count} · e.g. ${f.example} · ${f.why}`)),
    ...questions.map((q, i) => text(`q_${i}`, `**Question** · ${q}`, "caption")),
  ];
  const rulings = ["approve", "rework", "drop"];
  const buttons = gate
    ? rulings.flatMap((r) => [
        { id: `rule_${r}_label`, component: "Text", text: r },
        {
          id: `rule_${r}`,
          component: "Button",
          child: `rule_${r}_label`,
          variant: r === "approve" ? "primary" : "default",
          action: { event: { name: "rule", context: { gate, ruling: r } } },
        },
      ])
    : [];
  const column = [
    "title",
    "summary",
    ...(items.length ? ["divider", ...items.map((c) => c.id)] : []),
    ...(verdict.proposal ? ["proposal"] : []),
    ...(gate ? ["gate_note", "rulings"] : []),
  ];
  const components = [
    // A Column, not a Card, at the top: OpenBot's guide says chat already frames each surface.
    { id: "root", component: "Column", children: column, align: "stretch" },
    text("title", `## UI review: ${verdict.result}`),
    text("summary", { "@path": "/verdict/summary" }),
    { id: "divider", component: "Divider" },
    ...items,
    ...(verdict.proposal ? [text("proposal", `**Proposed fix (needs a person):** ${verdict.proposal}`)] : []),
    ...(gate
      ? [
          text("gate_note", `${gate} waits on a person. The reviewer can't rule.`, "caption"),
          { id: "rulings", component: "Row", children: rulings.map((r) => `rule_${r}`) },
          ...buttons,
        ]
      : []),
  ].filter((c) => column.includes(c.id) || c.id === "root" || c.id.startsWith("rule_"));
  return [
    { version: V, createSurface: { surfaceId, catalogId } },
    { version: V, updateComponents: { surfaceId, components } },
    { version: V, updateDataModel: { surfaceId, path: "/verdict", value: verdict } },
  ];
}

/** One plain-text version of the same verdict, for Slack, Teams or email (no A2UI there). */
export function verdictText(verdict, { gate = null } = {}) {
  const lines = [`UI review: ${verdict.result}. ${verdict.summary}`];
  for (const b of verdict.blocks ?? []) lines.push(`• Block ${b.rule}: ${b.file}:${b.line}, ${b.why}`);
  for (const f of verdict.flags ?? []) lines.push(`• Flag ${f.rule} ×${f.count}, e.g. ${f.example}`);
  for (const q of verdict.questions ?? []) lines.push(`? ${q}`);
  if (verdict.proposal) lines.push(`Proposed fix (needs a person): ${verdict.proposal}`);
  if (gate) lines.push(`${gate} waits on a person: reply approve, rework or drop.`);
  return lines.join("\n");
}

// Validation against the vendored A2UI 1.0 schemas: the message envelope, then each component
// against its basic-catalog definition, then the surface's own rules (one root, every child exists).
const load = (f) => JSON.parse(readFileSync(new URL(`./a2ui-schema/${f}`, import.meta.url), "utf8"));
const ajv = new Ajv2020({ strict: false, allErrors: true });
const common = load("common_types.json");
const catalog = load("basic_catalog.json");
ajv.addSchema(common, "common_types.json");
ajv.addSchema({ ...catalog, $id: "basic_catalog.json" });
const message = ajv.compile(load("agent_to_renderer.json"));

export function validate(messages) {
  const errors = [];
  for (const m of messages) {
    if (!message(m)) errors.push(...message.errors.map((e) => `message ${e.instancePath} ${e.message}`));
    for (const c of m.updateComponents?.components ?? []) {
      const check = ajv.getSchema(`basic_catalog.json#/components/${c.component}`);
      if (!check) errors.push(`${c.id}: ${c.component} is not in the basic catalog`);
      else if (!check(c)) errors.push(...check.errors.map((e) => `${c.id}${e.instancePath} ${e.message}`));
    }
    const comps = m.updateComponents?.components;
    if (comps) {
      const ids = new Set(comps.map((c) => c.id));
      if (!ids.has("root")) errors.push("no component has id root");
      for (const c of comps)
        for (const k of [c.child, ...(Array.isArray(c.children) ? c.children : [])].filter(Boolean))
          if (!ids.has(k)) errors.push(`${c.id} points at missing ${k}`);
    }
  }
  return errors;
}
