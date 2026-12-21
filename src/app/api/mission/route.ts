import { NextRequest, NextResponse } from "next/server";
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { rejectNonLocal } from "@/lib/local-request";
import snapshotFile from "@/lib/mission/snapshot.json";
import type { MissionSnapshot, Ruling } from "@/lib/mission/types";

export const dynamic = "force-dynamic";

const run = promisify(execFile);
const ROOT = process.cwd();
const CLI = path.join(ROOT, "product-studio/bin/product-studio.js");
const RULINGS = path.join(ROOT, "studio/.state/mission-rulings.json");
const RULINGS_OK = new Set<Ruling>(["approve", "rework", "drop"]);

function readSnapshot(): MissionSnapshot {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, "src/lib/mission/snapshot.json"), "utf8"));
  } catch {
    return snapshotFile as MissionSnapshot;
  }
}

async function refresh() {
  await run("node", [path.join(ROOT, "scripts/mission-snapshot.mjs")], { cwd: ROOT });
}

// A person's ruling from the /mission canvas. Localhost only: the click is the person, and the
// studio CLI still checks that the name holds the role the gate waits on.
//   { id, ruling: "approve"|"rework"|"drop", note? }   gate → `loops gate`, task → .state file
//   { refresh: true }                                  rebuild the snapshot only
export async function POST(req: NextRequest) {
  const refused = rejectNonLocal(req);
  if (refused) return refused;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Expected a JSON body." }, { status: 400 });
  }
  if (body.refresh === true) {
    await refresh();
    return NextResponse.json({ ok: true });
  }

  const { id, ruling, note } = body as { id?: unknown; ruling?: unknown; note?: unknown };
  const decision = readSnapshot().decisions.find((d) => d.id === id);
  if (!decision) return NextResponse.json({ ok: false, error: "No such decision." }, { status: 404 });
  if (!RULINGS_OK.has(ruling as Ruling)) {
    return NextResponse.json({ ok: false, error: "Ruling must be approve, rework or drop." }, { status: 400 });
  }

  if (decision.kind === "gate") {
    const args = [CLI, "loops", "gate", decision.id, String(ruling), "--by", decision.by];
    if (typeof note === "string" && note.trim()) args.push("--note", note.trim().slice(0, 500));
    try {
      await run("node", args, { cwd: ROOT });
    } catch (e) {
      const err = e as { stdout?: string; stderr?: string };
      const why = `${err.stderr ?? ""}${err.stdout ?? ""}`.trim().split("\n").slice(-3).join(" ");
      return NextResponse.json({ ok: false, error: why || "The studio refused the ruling." }, { status: 409 });
    }
  } else {
    let all: Record<string, unknown> = {};
    try {
      all = JSON.parse(fs.readFileSync(RULINGS, "utf8"));
    } catch {}
    all[decision.id] = { ruling, at: new Date().toISOString() };
    fs.mkdirSync(path.dirname(RULINGS), { recursive: true });
    fs.writeFileSync(RULINGS, JSON.stringify(all, null, 2) + "\n");
  }
  await refresh();
  return NextResponse.json({ ok: true });
}
