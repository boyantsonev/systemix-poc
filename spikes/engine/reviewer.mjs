// Engine spike: the UI reviewer. One Claude Code session whose only tools are the studio's
// read tools (studio-mcp.mjs). It returns a verdict; it never fixes or rules.
import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const PROMPT = readFileSync(join(HERE, "reviewer-prompt.md"), "utf8");

/** Run the reviewer on paths. Uses the Claude Code login, so no API key is needed. */
export function review({ paths, surface = "product", model = "sonnet" }) {
  const prompt = PROMPT.replace("{{PATHS}}", paths.join(", ")).replace("{{SURFACE}}", surface);
  const args = [
    "-p", prompt, "--model", model,
    "--mcp-config", join(HERE, "mcp.json"), "--strict-mcp-config", "--setting-sources", "project",
    "--allowedTools", "mcp__studio__rules_check", "mcp__studio__loops_status",
    "--output-format", "json",
  ];
  return new Promise((ok, no) => {
    const child = execFile("claude", args, { cwd: ROOT, maxBuffer: 8 << 20, timeout: 300_000 }, (err, out) => {
      if (err) return no(err);
      try {
        const run = JSON.parse(out);
        const text = String(run.result).trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
        ok({
          run: { model, turns: run.num_turns, cost_usd: run.total_cost_usd, ms: run.duration_ms },
          verdict: JSON.parse(text),
        });
      } catch (e) {
        no(new Error(`The reviewer did not return a verdict: ${e.message}`));
      }
    });
    child.stdin?.end();
  });
}

/** The saved verdict from a real run on the landing page, for tests and demos at no cost. */
export const sample = () => JSON.parse(readFileSync(join(HERE, "samples/landing-verdict.json"), "utf8"));
