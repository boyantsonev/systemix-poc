// The shape scripts/mission-snapshot.mjs writes to snapshot.json.
export type Lens = "analytics" | "health" | "feedback" | "competitors";

export type MissionStep = { id: string; label: string; event: string | null; page: string | null };

export type MissionDecision = {
  id: string;
  title: string;
  ask: string;
  evidence: string;
  step: string | null;
  link?: string;
};

export type MissionSnapshot = {
  version: number;
  generated: string;
  product: string;
  steps: MissionStep[];
  lenses: {
    analytics: { status: string; why: string; counts: Record<string, number | null> };
    health: {
      status: string;
      score: number;
      band: string;
      dimensions: { id: string; name: string; score: number }[];
      landing: { result: string; blocks: number; flags: number; byRule: Record<string, number> };
    };
    feedback: { status: string; interviews: { done: number; target: number }; why: string | null };
    competitors: {
      status: string;
      source: string;
      items: { name: string; date: string; note: string; step: string }[];
    };
  };
  decisions: MissionDecision[];
};
