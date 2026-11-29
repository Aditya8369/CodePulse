"use client";

import React, { useMemo, useState } from "react";
import { Pause, Play, Gavel, ShieldCheck, Activity } from "lucide-react";

export type OverrideRuling =
  | "INVALIDATE_MATCH"
  | "AWARD_WIN_PLAYER_A"
  | "AWARD_WIN_PLAYER_B"
  | "SCHEDULE_REMATCH";

export interface TelemetryFrame {
  timestampMs: number;
  playerAKeystroke: string;
  playerACode: string;
  playerBKeystroke: string;
  playerBCode: string;
  serverOutput: string;
  latencyAMs: number;
  latencyBMs: number;
}

export const DEFAULT_DISPUTE_FRAMES: TelemetryFrame[] = [
  {
    timestampMs: 0,
    playerAKeystroke: "let ans = 0;",
    playerACode: "function run(a) { let ans = 0; return ans; }",
    playerBKeystroke: "let sum = 0;",
    playerBCode: "function run(a) { let sum = 0; return sum; }",
    serverOutput: "Match start synced (t=0ms)",
    latencyAMs: 22,
    latencyBMs: 28,
  },
  {
    timestampMs: 1500,
    playerAKeystroke: "for (const n of a) ans += n;",
    playerACode: "function run(a) { let ans = 0; for (const n of a) ans += n; return ans; }",
    playerBKeystroke: "return a.reduce((x,y)=>x+y,0);",
    playerBCode: "function run(a) { return a.reduce((x,y)=>x+y,0); }",
    serverOutput: "Sample batch 1/3 passed on both clients",
    latencyAMs: 145,
    latencyBMs: 34,
  },
  {
    timestampMs: 3500,
    playerAKeystroke: "// sabotage pulse check",
    playerACode: "function run(a) { let ans = 0; for (const n of a) ans += n; return ans; }",
    playerBKeystroke: "if (!a) return 0;",
    playerBCode: "function run(a) { if (!a) return 0; return a.reduce((x,y)=>x+y,0); }",
    serverOutput: "Compiler runner timeout reported on Player A frame",
    latencyAMs: 210,
    latencyBMs: 39,
  },
];

export interface AdminDisputeDashboardProps {
  disputeId?: string;
  matchId?: string;
  frames?: TelemetryFrame[];
}

export const AdminDisputeDashboard: React.FC<AdminDisputeDashboardProps> = ({
  disputeId = "disp-finals-596",
  matchId = "match-semi-01",
  frames = DEFAULT_DISPUTE_FRAMES,
}) => {
  const maxMs = frames[frames.length - 1]?.timestampMs ?? 3500;
  const [timestampMs, setTimestampMs] = useState<number>(1500);
  const [paused, setPaused] = useState<boolean>(true);
  const [judgeReason, setJudgeReason] = useState<string>(
    "Verified network jitter spike on Player A at 3500ms during finals evaluation.",
  );
  const [activeRuling, setActiveRuling] = useState<string | null>(null);

  const currentFrame = useMemo(() => {
    let chosen = frames[0];
    for (const f of frames) {
      if (f.timestampMs <= timestampMs) {
        chosen = f;
      }
    }
    return chosen;
  }, [frames, timestampMs]);

  const applyRuling = (ruling: OverrideRuling) => {
    setActiveRuling(ruling);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-white/10 bg-black/60 p-6 text-white backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-red-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-red-400 border border-red-500/20">
              DISPUTED MATCH REVIEW
            </span>
            <span className="font-mono text-xs text-zinc-400">ID: {disputeId}</span>
          </div>
          <h1 className="mt-1 text-2xl font-black tracking-tight">
            Match Telemetry Scrubber & Ruling Engine
          </h1>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs">
          <Activity className="h-4 w-4 text-emerald-400" />
          <span>Match: {matchId}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-cyan-500/20 bg-cyan-950/10 p-4">
          <div className="flex items-center justify-between text-xs text-cyan-300">
            <span className="font-semibold">Player A Snapshot</span>
            <span className="font-mono">{currentFrame.latencyAMs} ms ping</span>
          </div>
          <div className="text-xs text-zinc-400">
            Recent Keystroke: <code className="text-white">{currentFrame.playerAKeystroke}</code>
          </div>
          <pre
            data-testid="player-a-code"
            className="overflow-x-auto rounded bg-black/60 p-3 font-mono text-xs text-cyan-200"
          >
            {currentFrame.playerACode}
          </pre>
        </div>

        <div className="space-y-2 rounded-xl border border-purple-500/20 bg-purple-950/10 p-4">
          <div className="flex items-center justify-between text-xs text-purple-300">
            <span className="font-semibold">Player B Snapshot</span>
            <span className="font-mono">{currentFrame.latencyBMs} ms ping</span>
          </div>
          <div className="text-xs text-zinc-400">
            Recent Keystroke: <code className="text-white">{currentFrame.playerBKeystroke}</code>
          </div>
          <pre
            data-testid="player-b-code"
            className="overflow-x-auto rounded bg-black/60 p-3 font-mono text-xs text-purple-200"
          >
            {currentFrame.playerBCode}
          </pre>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-zinc-950/60 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-zinc-300">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaused((p) => !p)}
              className="rounded-lg border border-white/10 bg-zinc-900 p-1.5 hover:bg-zinc-800"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <span className="font-mono">Sync Scrubber</span>
          </div>
          <span data-testid="scrubber-timestamp-ms" className="font-mono text-indigo-300">
            {timestampMs} ms / {maxMs} ms
          </span>
        </div>

        <input
          data-testid="timeline-scrubber"
          type="range"
          min={0}
          max={maxMs}
          step={100}
          value={timestampMs}
          onChange={(e) => setTimestampMs(Number(e.target.value))}
          className="w-full accent-indigo-500"
        />

        <div className="rounded bg-black/40 p-2 text-xs font-mono text-zinc-300">
          <span className="text-zinc-500">Runner Telemetry: </span>
          <span data-testid="server-test-output">{currentFrame.serverOutput}</span>
        </div>
      </div>

      <div className="rounded-xl border border-amber-500/20 bg-amber-950/10 p-4 space-y-3">
        <div className="flex items-center gap-2 text-amber-300 text-sm font-bold">
          <Gavel className="h-4 w-4" />
          <span>Adjudication & Override Actions</span>
        </div>

        <textarea
          value={judgeReason}
          onChange={(e) => setJudgeReason(e.target.value)}
          placeholder="Detailed reasoning for administrative override..."
          rows={3}
          className="w-full rounded-lg border border-white/10 bg-black/50 p-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-2">
            {(
              [
                "AWARD_WIN_PLAYER_A",
                "AWARD_WIN_PLAYER_B",
                "SCHEDULE_REMATCH",
                "INVALIDATE_MATCH",
              ] as OverrideRuling[]
            ).map((action) => (
              <button
                key={action}
                data-testid={`ruling-${action}`}
                onClick={() => applyRuling(action)}
                className="rounded-lg border border-indigo-500/40 bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/25"
              >
                {action}
              </button>
            ))}
          </div>

          {activeRuling && (
            <div
              data-testid="adjudication-ruling-banner"
              className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-3 text-xs text-emerald-200"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Recorded Ruling: {activeRuling}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDisputeDashboard;
