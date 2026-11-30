'use client';

import React, { useState } from 'react';
import type { DeveloperPersonaResult } from '../../lib/persona-classifier';

export interface DeveloperPersonaCardProps {
  persona: DeveloperPersonaResult;
  username?: string;
}

const RARITY_STYLES: Record<DeveloperPersonaResult['rarity'], string> = {
  Mythic: 'bg-sky-500/20 text-sky-200 border-sky-400/50 shadow-sky-500/20',
  Epic: 'bg-blue-500/20 text-blue-200 border-blue-400/50 shadow-blue-500/20',
  Rare: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40 shadow-indigo-500/15',
};

export function DeveloperPersonaCard({
  persona,
  username = 'Itssonia7',
}: DeveloperPersonaCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <section
      aria-label="Developer Persona Archetype Card"
      data-testid="developer-persona-card"
      className="rounded-2xl border border-sky-400/30 bg-slate-900/75 p-6 text-slate-100 shadow-xl backdrop-blur-md transition-all duration-300"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-300/30 bg-gradient-to-br from-sky-500/30 via-blue-600/20 to-indigo-900/40 text-4xl shadow-inner"
          >
            {persona.emoji}
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-sky-300/90">
              @{username} · {persona.matchScorePercent}% Archetype Alignment
            </p>
            <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white">
              {persona.title}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{persona.tagline}</p>
          </div>
        </div>

        <span
          data-testid="persona-rarity-badge"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm animate-pulse ${RARITY_STYLES[persona.rarity]}`}
        >
          <span>✦</span>
          <span>{persona.rarity}</span>
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-sky-500/20 bg-slate-950/60 p-3.5">
          <span className="text-xs font-medium uppercase tracking-wide text-sky-300/80">
            Peak Coding Hours
          </span>
          <p data-testid="persona-peak-hours" className="mt-1 text-sm font-semibold text-white">
            {persona.peakCodingHours}
          </p>
        </div>

        <div className="rounded-xl border border-sky-500/20 bg-slate-950/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-sky-300/80">
              Personality Traits
            </span>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-xs font-medium text-sky-300 hover:text-sky-200 underline-offset-2 hover:underline"
            >
              {expanded ? 'Compact' : 'Expand'}
            </button>
          </div>
          <ul data-testid="persona-traits-list" className="mt-2 flex flex-wrap gap-1.5">
            {persona.traits.map((trait) => (
              <li
                key={trait}
                className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-100"
              >
                {trait}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-800/90 pt-3.5 text-xs text-slate-300 sm:grid-cols-4">
          <div>
            <span className="text-slate-400">Night Ratio:</span>{' '}
            <strong className="text-sky-200">
              {(persona.metricsBreakdown.nightOwlRatio * 100).toFixed(0)}%
            </strong>
          </div>
          <div>
            <span className="text-slate-400">Dawn Ratio:</span>{' '}
            <strong className="text-sky-200">
              {(persona.metricsBreakdown.dawnShipperRatio * 100).toFixed(0)}%
            </strong>
          </div>
          <div>
            <span className="text-slate-400">Review/Commit:</span>{' '}
            <strong className="text-sky-200">{persona.metricsBreakdown.reviewToCommitRatio}</strong>
          </div>
          <div>
            <span className="text-slate-400">Commits/Day:</span>{' '}
            <strong className="text-sky-200">{persona.metricsBreakdown.commitsPerActiveDay}</strong>
          </div>
        </div>
      )}
    </section>
  );
}
