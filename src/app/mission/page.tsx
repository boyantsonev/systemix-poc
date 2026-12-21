import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MissionCanvas } from "@/components/mission/MissionCanvas";
import type { MissionSnapshot } from "@/lib/mission/types";

// Systemix's own mission control (docs/discovery/design-fleet/spike.md). It shows internal
// decisions and writes the repo, so it only runs locally: a deployed site answers 404.
// Rebuild the data with `node scripts/mission-snapshot.mjs`, or Refresh on the page.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mission control",
  robots: { index: false, follow: false },
};

export default function MissionPage() {
  if (process.env.VERCEL) notFound();
  const file = path.join(process.cwd(), "src/lib/mission/snapshot.json");
  const snapshot = JSON.parse(fs.readFileSync(file, "utf8")) as MissionSnapshot;
  return <MissionCanvas snapshot={snapshot} />;
}
