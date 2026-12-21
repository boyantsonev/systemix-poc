"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { MissionSnapshot, MissionStep, MissionDecision, Lens, Ruling } from "@/lib/mission/types";

type StepData = {
  step: MissionStep;
  count: number | null;
  rivals: string[];
  health: string | null;
  voice: string | null;
  lenses: Record<Lens, boolean>;
};
type CardState = { busy?: boolean; error?: string };
type CardData = { decision: MissionDecision; state: CardState; onRule: (id: string, r: Ruling) => void };
const RULINGS: Ruling[] = ["approve", "rework", "drop"];

const COL = 280;

function StepNode({ data }: NodeProps<Node<StepData>>) {
  const { step, count, rivals, health, voice, lenses } = data;
  return (
    <div className="w-60 rounded-md border border-border bg-card p-3 text-card-foreground">
      <Handle type="target" position={Position.Left} className="opacity-0" />
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{step.event ?? "no event yet"}</div>
      <div className="mt-1 text-sm font-semibold">{step.label}</div>
      {lenses.analytics && (
        <div className="mt-2 text-xs">
          <span className="text-muted-foreground">Analytics </span>
          {count === null ? <span className="text-warning">not connected</span> : count}
        </div>
      )}
      {lenses.health && health && (
        <div className="mt-1 text-xs">
          <span className="text-muted-foreground">Design system </span>
          {health}
        </div>
      )}
      {lenses.feedback && voice && (
        <div className="mt-1 text-xs">
          <span className="text-muted-foreground">Feedback </span>
          {voice}
        </div>
      )}
      {lenses.competitors && rivals.length > 0 && (
        <ul className="mt-2 space-y-1 border-t border-border pt-2 text-xs text-muted-foreground">
          {rivals.map((r) => (
            <li key={r}>↗ {r}</li>
          ))}
        </ul>
      )}
      <Handle type="source" position={Position.Right} className="opacity-0" />
      <Handle id="cards" type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
}

function CardNode({ data }: NodeProps<Node<CardData>>) {
  const { decision: d, state, onRule } = data;
  const done = d.kind === "task" ? d.ruling : null;
  return (
    <div className="w-60 rounded-md border border-highlight bg-background p-3 text-foreground">
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <div className="text-xs uppercase tracking-wide text-highlight">
        {d.kind === "gate" ? "Gate" : "Decision"} · {d.id}
      </div>
      <div className="mt-1 text-sm font-semibold">{d.title}</div>
      <p className="mt-1 text-xs">{d.ask}</p>
      <p className="mt-1 text-xs text-muted-foreground">{d.evidence}</p>
      {d.kind === "gate" && (
        <p className="mt-1 text-xs text-muted-foreground">
          Rules as {d.by}, the {d.role}.
          {d.last && ` Last: ${d.last.ruling} at ${d.last.gate} by ${d.last.by}, ${d.last.date}.`}
        </p>
      )}
      {done ? (
        <div className="mt-2 text-xs text-success">
          Ruled: {done.ruling}, {done.at.slice(0, 10)}
        </div>
      ) : (
        <div className="nodrag mt-2 flex gap-1">
          {RULINGS.map((r) => (
            <button
              key={r}
              type="button"
              disabled={state.busy}
              onClick={() => onRule(d.id, r)}
              className="rounded border border-border px-2 py-0.5 text-xs hover:bg-muted disabled:opacity-50"
            >
              {r}
            </button>
          ))}
        </div>
      )}
      {state.busy && <div className="mt-1 text-xs text-muted-foreground">Saving…</div>}
      {state.error && <div className="mt-1 text-xs text-destructive">{state.error}</div>}
      {d.link && (
        <a href={d.link} className="mt-2 block text-xs underline" target="_blank" rel="noreferrer">
          Open the issue
        </a>
      )}
    </div>
  );
}

async function post(body: unknown): Promise<string | null> {
  try {
    const res = await fetch("/api/mission", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    return res.ok && json.ok ? null : (json.error ?? `Refused (${res.status}).`);
  } catch {
    return "The local server did not answer.";
  }
}

const nodeTypes = { step: StepNode, card: CardNode };

const LENS_LABEL: Record<Lens, string> = {
  analytics: "Product analytics",
  health: "Design-system health",
  feedback: "Customer feedback",
  competitors: "Competitor watch",
};

export function MissionCanvas({ snapshot }: { snapshot: MissionSnapshot }) {
  const [lenses, setLenses] = useState<Record<Lens, boolean>>({
    analytics: true,
    health: true,
    feedback: true,
    competitors: true,
  });
  const router = useRouter();
  const [cards, setCards] = useState<Record<string, CardState>>({});
  const [refreshing, setRefreshing] = useState(false);
  const refresh = async () => {
    setRefreshing(true);
    await post({ refresh: true });
    router.refresh();
    setRefreshing(false);
  };
  const { analytics, health, feedback, competitors } = snapshot.lenses;

  const flow = useMemo(() => {
    const onRule = async (id: string, ruling: Ruling) => {
      setCards((s) => ({ ...s, [id]: { busy: true } }));
      const error = await post({ id, ruling });
      setCards((s) => ({ ...s, [id]: error ? { error } : {} }));
      if (!error) router.refresh();
    };
    const landing = `${health.score}/100 · ${health.landing.flags} flags`;
    const nodes: Node[] = snapshot.steps.map((step, i) => ({
      id: `step-${step.id}`,
      type: "step",
      position: { x: i * COL, y: 0 },
      data: {
        step,
        count: analytics.counts[step.id] ?? null,
        rivals: competitors.items.filter((c) => c.step === step.id).map((c) => c.name),
        health: step.page?.startsWith("/") ? landing : null,
        voice: step.id === "talk" ? `${feedback.interviews.done} of ${feedback.interviews.target} interviews` : null,
        lenses,
      } satisfies StepData,
    }));
    const edges: Edge[] = snapshot.steps.slice(1).map((s, i) => ({
      id: `e-${i}`,
      source: `step-${snapshot.steps[i].id}`,
      target: `step-${s.id}`,
    }));
    const stacked: Record<string, number> = {};
    snapshot.decisions.forEach((d, i) => {
      const col = d.step ? snapshot.steps.findIndex((s) => s.id === d.step) : snapshot.steps.length;
      const row = (stacked[col] = (stacked[col] ?? 0) + 1);
      nodes.push({
        id: `card-${d.id}`,
        type: "card",
        position: { x: col * COL, y: 160 + row * 210 },
        data: { decision: d, state: cards[d.id] ?? {}, onRule } satisfies CardData,
      });
      if (d.step)
        edges.push({
          id: `pin-${i}`,
          source: `step-${d.step}`,
          sourceHandle: "cards",
          target: `card-${d.id}`,
          style: { strokeDasharray: "4 4" },
        });
    });
    return { nodes, edges };
  }, [snapshot, analytics, health, feedback, competitors, lenses, cards, router]);

  return (
    <div className="flex h-dvh flex-col bg-background text-foreground">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border px-4 py-3">
        <div>
          <div className="text-sm font-semibold">{snapshot.product} mission control</div>
          <div className="text-xs text-muted-foreground">Snapshot {snapshot.generated} · local only</div>
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={refreshing}
          className="rounded border border-border px-2 py-1 text-xs hover:bg-muted disabled:opacity-50"
        >
          {refreshing ? "Refreshing…" : "Refresh"}
        </button>
        {(Object.keys(LENS_LABEL) as Lens[]).map((l) => (
          <label key={l} className="flex items-center gap-1 text-xs">
            <input
              type="checkbox"
              checked={lenses[l]}
              onChange={() => setLenses((s) => ({ ...s, [l]: !s[l] }))}
            />
            {LENS_LABEL[l]}
          </label>
        ))}
      </header>
      <div className="grid gap-px border-b border-border bg-border text-xs sm:grid-cols-4">
        <Summary title="Product analytics" status={analytics.status} body={analytics.why} />
        <Summary
          title="Design-system health"
          status={`${health.score}/100 ${health.band}`}
          body={health.dimensions.map((d) => `${d.id} ${d.score}`).join(" · ")}
        />
        <Summary
          title="Customer feedback"
          status={`${feedback.interviews.done} of ${feedback.interviews.target} interviews`}
          body={feedback.why ?? ""}
        />
        <Summary title="Competitor watch" status={competitors.status} body={competitors.source} />
      </div>
      <div className="min-h-0 flex-1">
        <ReactFlow
          nodes={flow.nodes}
          edges={flow.edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          nodesConnectable={false}
          proOptions={{ hideAttribution: true }}
          minZoom={0.2}
        >
          <Background gap={24} />
          <Controls showInteractive={false} position="bottom-right" />
        </ReactFlow>
      </div>
    </div>
  );
}

function Summary({ title, status, body }: { title: string; status: string; body: string }) {
  return (
    <div className="bg-background px-4 py-2">
      <div className="text-muted-foreground">{title}</div>
      <div className="font-semibold">{status}</div>
      <div className="text-muted-foreground">{body}</div>
    </div>
  );
}
