export type PersonaArchetypeId =
  | 'night-owl-architect'
  | 'dawn-shipper'
  | 'code-guardian'
  | 'tenx-shipper'
  | 'polyglot-artisan';

export type PersonaRarity = 'Mythic' | 'Epic' | 'Rare';

export interface DeveloperStatsInput {
  totalCommits: number;
  activeDays: number;
  currentStreakDays: number;
  prReviewsCount: number;
  languages: Record<string, number>; // language name -> commit count or share
}

export interface CommitActivityPoint {
  hourOfDay: number; // 0 - 23
  count: number;
}

export interface DeveloperPersonaResult {
  id: PersonaArchetypeId;
  title: string;
  emoji: string;
  rarity: PersonaRarity;
  tagline: string;
  peakCodingHours: string;
  traits: string[];
  matchScorePercent: number;
  metricsBreakdown: {
    nightOwlRatio: number;
    dawnShipperRatio: number;
    reviewToCommitRatio: number;
    commitsPerActiveDay: number;
    polyglotLanguagesCount: number;
    maxLanguageShare: number;
  };
}

export function classifyDeveloperPersona(
  stats: DeveloperStatsInput,
  commitActivity: readonly CommitActivityPoint[],
): DeveloperPersonaResult {
  const totalActivityEvents = Math.max(
    1,
    commitActivity.reduce((sum, item) => sum + Math.max(0, item.count), 0),
  );

  // Night Owl: > 40% of commits between 9 PM (21) and 4 AM (0..4)
  const nightOwlCount = commitActivity
    .filter((item) => item.hourOfDay >= 21 || item.hourOfDay <= 4)
    .reduce((sum, item) => sum + Math.max(0, item.count), 0);
  const nightOwlRatio = nightOwlCount / totalActivityEvents;

  // Dawn Shipper: > 40% of commits between 5 AM (5) and 10 AM (10)
  const dawnShipperCount = commitActivity
    .filter((item) => item.hourOfDay >= 5 && item.hourOfDay <= 10)
    .reduce((sum, item) => sum + Math.max(0, item.count), 0);
  const dawnShipperRatio = dawnShipperCount / totalActivityEvents;

  // Code Guardian: High PR review-to-commit ratio (> 0.5)
  const safeCommits = Math.max(1, stats.totalCommits);
  const reviewToCommitRatio = stats.prReviewsCount / safeCommits;

  // 10x Shipper: > 10 commits per active day and high streak (> 30 days)
  const safeActiveDays = Math.max(1, stats.activeDays);
  const commitsPerActiveDay = stats.totalCommits / safeActiveDays;

  // Polyglot Artisan: Contributes across 5+ languages with no single language > 40%
  const languageEntries = Object.entries(stats.languages).filter(([, v]) => v > 0);
  const totalLangUnits = Math.max(
    1,
    languageEntries.reduce((sum, [, v]) => sum + v, 0),
  );
  const polyglotLanguagesCount = languageEntries.length;
  const maxLanguageShare =
    languageEntries.length === 0
      ? 1
      : Math.max(...languageEntries.map(([, v]) => v / totalLangUnits));

  const sortedHours = [...commitActivity].sort((a, b) => b.count - a.count);
  const topHour = sortedHours[0]?.hourOfDay ?? 22;
  const formatHour12 = (h: number): string => {
    const mod = ((h % 24) + 24) % 24;
    const suffix = mod >= 12 ? 'PM' : 'AM';
    const hour12 = mod % 12 === 0 ? 12 : mod % 12;
    return `${hour12}:00 ${suffix}`;
  };

  const metricsBreakdown = {
    nightOwlRatio: Number(nightOwlRatio.toFixed(3)),
    dawnShipperRatio: Number(dawnShipperRatio.toFixed(3)),
    reviewToCommitRatio: Number(reviewToCommitRatio.toFixed(3)),
    commitsPerActiveDay: Number(commitsPerActiveDay.toFixed(2)),
    polyglotLanguagesCount,
    maxLanguageShare: Number(maxLanguageShare.toFixed(3)),
  };

  if (nightOwlRatio > 0.4) {
    return {
      id: 'night-owl-architect',
      title: 'The Night Owl Architect',
      emoji: '🦉',
      rarity: 'Mythic',
      tagline: 'Designs resilient systems while the rest of the timezone sleeps.',
      peakCodingHours: '9:00 PM – 4:00 AM',
      traits: [
        'Deep-Work Late Night Focus',
        'Architectural System Craft',
        'Low-Interruption Flow State',
      ],
      matchScorePercent: Math.min(99, Math.round(nightOwlRatio * 100 + 25)),
      metricsBreakdown,
    };
  }

  if (dawnShipperRatio > 0.4) {
    return {
      id: 'dawn-shipper',
      title: 'The Dawn Shipper',
      emoji: '🌅',
      rarity: 'Epic',
      tagline: 'Turns first-light coffee into merged pull requests before standup.',
      peakCodingHours: '5:00 AM – 10:00 AM',
      traits: [
        'Early-Morning Momentum',
        'High-Clarity First Commits',
        'Consistent Daily Cadence',
      ],
      matchScorePercent: Math.min(99, Math.round(dawnShipperRatio * 100 + 25)),
      metricsBreakdown,
    };
  }

  if (reviewToCommitRatio > 0.5) {
    return {
      id: 'code-guardian',
      title: 'The Code Guardian',
      emoji: '🛡️',
      rarity: 'Epic',
      tagline: 'Elevates repository quality through thorough reviews and sharp feedback.',
      peakCodingHours: `${formatHour12(topHour)} Peak Review Window`,
      traits: [
        'Rigorous PR Quality Gate',
        'Edge-Case & Security Vigilance',
        'Team Multiplier & Mentor',
      ],
      matchScorePercent: Math.min(99, Math.round(Math.min(1, reviewToCommitRatio) * 85 + 14)),
      metricsBreakdown,
    };
  }

  if (commitsPerActiveDay > 10 && stats.currentStreakDays > 30) {
    return {
      id: 'tenx-shipper',
      title: 'The 10x Shipper',
      emoji: '⚡',
      rarity: 'Mythic',
      tagline: 'Sustains high-velocity shipping across multi-week streaks.',
      peakCodingHours: `${formatHour12(topHour)} High-Throughput Window`,
      traits: [
        'Sustained Multi-Week Streak',
        'Rapid Feature Delivery',
        'High Daily Commit Velocity',
      ],
      matchScorePercent: Math.min(99, Math.round(65 + Math.min(34, stats.currentStreakDays))),
      metricsBreakdown,
    };
  }

  if (polyglotLanguagesCount >= 5 && maxLanguageShare <= 0.4) {
    return {
      id: 'polyglot-artisan',
      title: 'The Polyglot Artisan',
      emoji: '🌐',
      rarity: 'Rare',
      tagline: 'Fluently bridges diverse languages, runtimes, and engineering stacks.',
      peakCodingHours: `${formatHour12(topHour)} Cross-Stack Window`,
      traits: [
        'Multi-Language Fluency',
        'Balanced Stack Versatility',
        'Adaptable Problem Solver',
      ],
      matchScorePercent: Math.min(98, Math.round(55 + polyglotLanguagesCount * 7)),
      metricsBreakdown,
    };
  }

  return {
    id: 'polyglot-artisan',
    title: 'The Polyglot Artisan',
    emoji: '🌐',
    rarity: 'Rare',
    tagline: 'Builds across multiple tools and steadily refines engineering craft.',
    peakCodingHours: `${formatHour12(topHour)} Active Window`,
    traits: ['Steady Contributor', 'Cross-Domain Curiosity', 'Incremental Builder'],
    matchScorePercent: 72,
    metricsBreakdown,
  };
}
