#!/usr/bin/env node
// Engine spike: the product studio as an MCP server (stdio, newline-delimited JSON-RPC, no deps).
// Read tools only. Ruling on a gate is a person's act, so `loops gate` is deliberately not a tool:
// an agent connected here can check work and report, never approve it.
//   node spikes/engine/studio-mcp.mjs [--root <repo>]
import { execFile } from "node:child_process";
import { createInterface } from "node:readline";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const CLI = join(HERE, "../../product-studio/bin/product-studio.js");
const i = process.argv.indexOf("--root");
const ROOT = resolve(i > 0 ? process.argv[i + 1] : join(HERE, "../.."));

const studio = (args) =>
  new Promise((ok) =>
    execFile("node", [CLI, ...args, "--json", "--root", ROOT], { cwd: ROOT, maxBuffer: 8 << 20 }, (err, out, errOut) =>
      ok({ code: err ? (err.code ?? 1) : 0, out: out || errOut }),
    ),
  );

const paths = { type: "array", items: { type: "string" }, description: "Files or folders, relative to the repo root." };
const TOOLS = [
  {
    name: "rules_check",
    description: "Check files against studio/rules.md. Returns blocks (must fix) and flags (a person decides), each with rule id, file and line, plus review questions a person answers.",
    inputSchema: {
      type: "object",
      properties: { paths, surface: { type: "string", description: "e.g. marketing or product" } },
      required: ["paths"],
    },
    run: (a) => studio(["rules", "check", ...a.paths, ...(a.surface ? ["--surface", a.surface] : [])]),
  },
  {
    name: "score",
    description: "Score the design system 0-100 across tokens, rules, drift, components, rationale and accessibility.",
    inputSchema: { type: "object", properties: { path: { type: "string" } } },
    run: (a) => studio(["score", a.path ?? "src"]),
  },
  {
    name: "loops_status",
    description: "Every open goal: its step, whose ruling it waits on, and the last ruling. Read only.",
    inputSchema: { type: "object", properties: {} },
    run: () => studio(["loops", "status"]),
  },
];

// Paths must stay inside the repo: no absolute paths, no "..".
const safe = (p) => typeof p === "string" && !p.startsWith("/") && !p.split(/[\\/]/).includes("..");

const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
const fail = (id, code, message) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } }) + "\n");

createInterface({ input: process.stdin }).on("line", async (line) => {
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return fail(null, -32700, "Parse error");
  }
  const { id, method, params } = msg;
  if (id === undefined) return; // notifications (initialized, cancelled) need no answer
  if (method === "initialize")
    return reply(id, {
      protocolVersion: params?.protocolVersion ?? "2025-06-18",
      capabilities: { tools: {} },
      serverInfo: { name: "product-studio", version: "0.0.1-spike" },
    });
  if (method === "ping") return reply(id, {});
  if (method === "tools/list") return reply(id, { tools: TOOLS.map((t) => ({ name: t.name, description: t.description, inputSchema: t.inputSchema })) });
  if (method === "tools/call") {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) return fail(id, -32602, `Unknown tool: ${params?.name}`);
    const args = params.arguments ?? {};
    const given = [...(args.paths ?? []), ...(args.path ? [args.path] : [])];
    if (!given.every(safe)) return reply(id, { isError: true, content: [{ type: "text", text: "Paths must be relative and inside the repo." }] });
    const { code, out } = await tool.run(args);
    return reply(id, { isError: code > 1, content: [{ type: "text", text: out.trim() || `exit ${code}` }] });
  }
  fail(id, -32601, `Method not found: ${method}`);
});
