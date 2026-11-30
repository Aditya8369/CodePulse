import React from 'react';
import {
  classifyDeveloperPersona,
  type CommitActivityPoint,
  type DeveloperStatsInput,
} from '../../../lib/persona-classifier';
import { DeveloperPersonaCard } from '../../../components/cards/developer-persona-card';

const DEFAULT_PROFILE_STATS: DeveloperStatsInput = {
  totalCommits: 420,
  activeDays: 64,
  currentStreakDays: 36,
  prReviewsCount: 85,
  languages: {
    TypeScript: 120,
    Python: 100,
    Go: 80,
    Java: 70,
    'C++': 50,
  },
};

const DEFAULT_COMMIT_ACTIVITY: CommitActivityPoint[] = [
  { hourOfDay: 22, count: 48 },
  { hourOfDay: 23, count: 52 },
  { hourOfDay: 0, count: 38 },
  { hourOfDay: 1, count: 26 },
  { hourOfDay: 14, count: 18 },
  { hourOfDay: 18, count: 20 },
];

export default function ProfilePage() {
  const persona = classifyDeveloperPersona(DEFAULT_PROFILE_STATS, DEFAULT_COMMIT_ACTIVITY);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-white">Developer Profile</h1>
        <p className="text-sm text-slate-400">
          Dynamic commit cadence &amp; GitHub contribution archetype analysis.
        </p>
      </header>

      <DeveloperPersonaCard persona={persona} username="Itssonia7" />
    </main>
  );
}
