/**
 * Autonomous ELO-Calibrated AI Ghost Scrimmage Agents
 *
 * Calibrates human-like traits across specific ELO rating brackets:
 * - 1200 ELO (Novice / Apprentice)
 * - 1600 ELO (Proficient / Competitive)
 * - 2100 ELO (Master / Grandmaster)
 */

export type EloBracketTier = '1200' | '1600' | '2100';

export interface GhostHumanTraits {
  bracket: EloBracketTier;
  bracketLabel: string;
  nominalElo: number;
  typingSpeedWpmRange: [min: number, max: number];
  keyIntervalMeanMs: number;
  keyIntervalStdDevMs: number;
  reReadProblemPauseRangeSec: [min: number, max: number];
  reReadProblemPauseCount: number;
  syntaxTypoProbability: number;
  backspaceHesitationMs: number;
  testRunCadenceCount: number;
  initialPlanningPauseSec: number;
  algorithmicComplexityGoal: 'O(N^2) Brute Force' | 'O(N log N) Standard' | 'O(N) Optimal';
  refactoringStyle: 'BRUTE_TO_RECURSIVE' | 'EDGE_CASE_PATCHING' | 'OPTIMAL_REWRITE';
  description: string;
}

export const ELO_BRACKET_CONFIGS: Record<EloBracketTier, GhostHumanTraits> = {
  '1200': {
    bracket: '1200',
    bracketLabel: 'Apprentice Competitor',
    nominalElo: 1200,
    typingSpeedWpmRange: [32, 45],
    keyIntervalMeanMs: 155,
    keyIntervalStdDevMs: 40,
    reReadProblemPauseRangeSec: [6, 14],
    reReadProblemPauseCount: 3,
    syntaxTypoProbability: 0.12, // 12% typo chance on alphanumeric tokens
    backspaceHesitationMs: 380,
    testRunCadenceCount: 4, // Multiple premature test executions with failures
    initialPlanningPauseSec: 4, // Dives into code with little upfront architecture
    algorithmicComplexityGoal: 'O(N^2) Brute Force',
    refactoringStyle: 'BRUTE_TO_RECURSIVE',
    description:
      'Moderate cadence with frequent pauses to re-read constraints. Introduces intermediate syntax typos, mismatched brackets, and off-by-one errors before iterative patch repairs.',
  },
  '1600': {
    bracket: '1600',
    bracketLabel: 'Competitive Contender',
    nominalElo: 1600,
    typingSpeedWpmRange: [58, 75],
    keyIntervalMeanMs: 95,
    keyIntervalStdDevMs: 25,
    reReadProblemPauseRangeSec: [3, 7],
    reReadProblemPauseCount: 2,
    syntaxTypoProbability: 0.04, // 4% typo chance
    backspaceHesitationMs: 180,
    testRunCadenceCount: 2, // 1 run failing an edge case, 2nd run passing
    initialPlanningPauseSec: 8, // Structured mental setup
    algorithmicComplexityGoal: 'O(N log N) Standard',
    refactoringStyle: 'EDGE_CASE_PATCHING',
    description:
      'Steady typing cadence with deliberate pauses between logic chunks. Rapidly fixes minor typos and tests iteratively, handling standard edge cases cleanly on the second pass.',
  },
  '2100': {
    bracket: '2100',
    bracketLabel: 'Grandmaster Specialist',
    nominalElo: 2100,
    typingSpeedWpmRange: [92, 125],
    keyIntervalMeanMs: 58,
    keyIntervalStdDevMs: 14,
    reReadProblemPauseRangeSec: [1, 3],
    reReadProblemPauseCount: 0,
    syntaxTypoProbability: 0.007, // < 1% typos
    backspaceHesitationMs: 90,
    testRunCadenceCount: 1, // Single test run that immediately passes 100%
    initialPlanningPauseSec: 16, // Long deliberate upfront architectural planning phase
    algorithmicComplexityGoal: 'O(N) Optimal',
    refactoringStyle: 'OPTIMAL_REWRITE',
    description:
      'Long deliberate upfront pause analyzing invariants and complexity bounds, followed by fluent bursts of optimal, allocation-free code with near-zero syntax errors.',
  },
};

export interface GhostPersonaProfile {
  id: string;
  handle: string;
  displayName: string;
  avatarUrl: string;
  elo: number;
  bracket: EloBracketTier;
  countryCode: string;
  winRatePct: number;
  recentForm: ('W' | 'L')[];
  specialtyTag: string;
  isAiGhost: true;
}

export const GHOST_PERSONA_NAMES: Record<EloBracketTier, { handle: string; name: string; avatar: string; country: string }[]> = {
  '1200': [
    {
      handle: 'pixel_coder_22',
      name: 'Jordan Miller',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      country: 'US',
    },
    {
      handle: 'dev_rookie_99',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      country: 'CA',
    },
    {
      handle: 'syntax_wanderer',
      name: 'Mateo Alvarez',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
      country: 'MX',
    },
  ],
  '1600': [
    {
      handle: 'algo_viper',
      name: 'Liam Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      country: 'SG',
    },
    {
      handle: 'null_samurai',
      name: 'Freja Lindqvist',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
      country: 'SE',
    },
    {
      handle: 'stack_tracer_x',
      name: 'David O\'Connor',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      country: 'IE',
    },
  ],
  '2100': [
    {
      handle: 'byte_reaper_apex',
      name: 'Kaito Tanaka',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80',
      country: 'JP',
    },
    {
      handle: 'invariant_titan',
      name: 'Sophia von Braun',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      country: 'DE',
    },
    {
      handle: 'simd_overlord',
      name: 'Alexei Volkov',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80',
      country: 'PL',
    },
  ],
};

export interface GhostKeystrokeFrame {
  sequence: number;
  char: string;
  patch: string;
  delayMs: number;
  isTypo: boolean;
  isBackspace: boolean;
  isPause: boolean;
  phase: 'PLANNING' | 'SCAFFOLD' | 'DRAFTING' | 'TEST_RUN' | 'REFACTOR' | 'SUBMIT';
  cursorLine: number;
  cursorCol: number;
  timestampMs: number;
}

export interface ScrimmageSession {
  sessionId: string;
  battleId: string;
  userId: string;
  userElo: number;
  ghostPersona: GhostPersonaProfile;
  traits: GhostHumanTraits;
  challengeId: string;
  challengeTitle: string;
  startedAt: number;
  endedAt?: number;
  status: 'ACTIVE' | 'COMPLETED' | 'ABANDONED';
  totalGhostFrames: number;
}
