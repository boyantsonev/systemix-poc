import type { Metadata } from "next";
import { MissionCanvas } from "@/components/mission/MissionCanvas";
import snapshot from "@/lib/mission/snapshot.json";
import type { MissionSnapshot } from "@/lib/mission/types";

// Spike (docs/discovery/design-fleet/spike.md): Systemix's own mission control on a canvas.
// Unlinked and out of the index. Regenerate the data with `node scripts/mission-snapshot.mjs`.
export const metadata: Metadata = {
  title: "Mission control (spike)",
  robots: { index: false, follow: false },
};

export default function MissionPage() {
  return <MissionCanvas snapshot={snapshot as MissionSnapshot} />;
}
