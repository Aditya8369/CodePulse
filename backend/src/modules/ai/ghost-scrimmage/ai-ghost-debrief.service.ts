import { Injectable, Logger } from '@nestjs/common';
import {
  EloBracketTier,
  ELO_BRACKET_CONFIGS,
  GhostPersonaProfile,
} from './ai-ghost-persona.types';

export interface PlayerMatchMetrics {
  userId: string;
  userElo: number;
  timeToFirstKeystrokeMs: number;
  averageWpm: number;
  totalKeystrokes: number;
  backspaceCount: number;
  testRunsCount: number;
  solvedInSeconds: number;
  finalCodeLength: number;
  testsPassed: number;
  totalTests: number;
}

export interface GhostMatchMetrics {
  ghostId: string;
  bracket: EloBracketTier;
  nominalElo: number;
  timeToFirstKeystrokeMs: number;
  averageWpm: number;
  totalKeystrokes: number;
  backspaceCount: number;
  testRunsCount: number;
  solvedInSeconds: number;
  testsPassed: number;
  totalTests: number;
  algorithmicComplexity: string;
}

export interface ScrimmageDebriefReport {
  sessionId: string;
  battleId: string;
  matchOutcome: 'VICTORY' | 'DEFEAT' | 'DRAW';
  playerElo: number;
  ghostElo: number;
  estimatedEloDelta: number;
  summaryVerdict: string;
  comparativeMetrics: {
    planningPhase: {
      playerPlanningMs: number;
      ghostPlanningMs: number;
      verdict: string;
    };
    typingVelocity: {
      playerWpm: number;
      ghostWpm: number;
      verdict: string;
    };
    errorRecovery: {
      playerBackspaces: number;
      ghostBackspaces: number;
      backspaceRatio: number;
      verdict: string;
    };
    testExecutionCadence: {
      playerTestRuns: number;
      ghostTestRuns: number;
      verdict: string;
    };
    algorithmicComplexity: {
      playerEstimatedComplexity: string;
      ghostComplexity: string;
      optimalityScore: number; // 0-100
    };
  };
  coachingRecommendations: {
    category: 'ALGORITHM' | 'PACING' | 'DEBUGGING' | 'TYPING';
    title: string;
    description: string;
    actionableDrill: string;
  }[];
  bracketReadinessScore: number; // 0-100% readiness for next ELO tier
  generatedAt: string;
}

@Injectable()
export class AiGhostDebriefService {
  private readonly logger = new Logger(AiGhostDebriefService.name);

  /**
   * Generates a detailed post-match performance debrief comparing player vs ghost telemetry.
   */
  public generateDebrief(
    sessionId: string,
    battleId: string,
    player: PlayerMatchMetrics,
    ghost: GhostMatchMetrics,
    ghostProfile: GhostPersonaProfile,
  ): ScrimmageDebriefReport {
    // 1. Determine Match Outcome
    const playerPassedRatio = player.totalTests > 0 ? player.testsPassed / player.totalTests : 0;
    const ghostPassedRatio = ghost.totalTests > 0 ? ghost.testsPassed / ghost.totalTests : 0;

    let matchOutcome: 'VICTORY' | 'DEFEAT' | 'DRAW' = 'DRAW';
    if (playerPassedRatio > ghostPassedRatio) {
      matchOutcome = 'VICTORY';
    } else if (playerPassedRatio < ghostPassedRatio) {
      matchOutcome = 'DEFEAT';
    } else {
      // Tie-break on speed
      if (player.solvedInSeconds < ghost.solvedInSeconds) {
        matchOutcome = 'VICTORY';
      } else if (player.solvedInSeconds > ghost.solvedInSeconds) {
        matchOutcome = 'DEFEAT';
      }
    }

    // 2. Compute ELO Delta projection
    const expectedPlayer = 1 / (1 + Math.pow(10, (ghost.nominalElo - player.userElo) / 400));
    const actualScore = matchOutcome === 'VICTORY' ? 1 : matchOutcome === 'DRAW' ? 0.5 : 0;
    const kFactor = 32;
    const estimatedEloDelta = Math.round(kFactor * (actualScore - expectedPlayer));

    // 3. Planning phase evaluation
    const planningDiff = player.timeToFirstKeystrokeMs - ghost.timeToFirstKeystrokeMs;
    let planningVerdict = 'Comparable problem statement absorption time.';
    if (planningDiff < -4000) {
      planningVerdict = 'You started typing substantially faster than your opponent, showing quick pattern recognition.';
    } else if (planningDiff > 5000) {
      planningVerdict = 'You spent extra time planning. While deliberate, higher ELO brackets plan concurrently during initial scaffolding.';
    }

    // 4. Typing velocity evaluation
    const wpmDiff = player.averageWpm - ghost.averageWpm;
    let velocityVerdict = 'Typing cadence was closely matched.';
    if (wpmDiff > 15) {
      velocityVerdict = `Superior typing speed (+${Math.round(wpmDiff)} WPM above ${ghostProfile.displayName}).`;
    } else if (wpmDiff < -15) {
      velocityVerdict = `Opponent maintained higher continuous flow (+${Math.round(Math.abs(wpmDiff))} WPM).`;
    }

    // 5. Error recovery evaluation
    const backspaceRatio =
      player.totalKeystrokes > 0 ? (player.backspaceCount / player.totalKeystrokes) * 100 : 0;
    let errorVerdict = 'Solid syntax control with low correction overhead.';
    if (backspaceRatio > 12) {
      errorVerdict = 'High backspace frequency. Minor syntax errors or hesitation consumed significant match time.';
    }

    // 6. Test run cadence evaluation
    let testVerdict = 'Measured test executions.';
    if (player.testRunsCount > 4) {
      testVerdict = 'Frequent test executions before code stabilization. Try tracing execution mentally before clicking Run.';
    } else if (player.testRunsCount === 1 && player.testsPassed === player.totalTests) {
      testVerdict = 'Elite execution: First-pass 100% test pass rate!';
    }

    // 7. Coaching Recommendations based on Ghost ELO Bracket
    const recommendations: ScrimmageDebriefReport['coachingRecommendations'] = [];

    if (ghost.bracket === '1200') {
      recommendations.push({
        category: 'ALGORITHM',
        title: 'Elevate from O(N^2) to O(N)',
        description: 'Trade auxiliary space for time by caching past lookups in a hash table or Set rather than nested iteration.',
        actionableDrill: 'Complete 3 "Two-Pointer / Hash Map" medium drills under 10 minutes.',
      });
      recommendations.push({
        category: 'DEBUGGING',
        title: 'Check Off-By-One Bounds',
        description: 'Notice how array length boundaries (< vs <=) frequently lead to out-of-bounds runtime faults in competitive battles.',
        actionableDrill: 'Review loop termination conditions before your first test suite execution.',
      });
    } else if (ghost.bracket === '1600') {
      recommendations.push({
        category: 'ALGORITHM',
        title: 'Anticipate Zero & Negative Edge Cases',
        description: 'Competitive contenders frequently stumble on 0, empty inputs, or duplicate values. Handle them upfront.',
        actionableDrill: 'Add guard clauses at line 1 before main data structure allocation.',
      });
      recommendations.push({
        category: 'PACING',
        title: 'Accelerate Core Scaffolding',
        description: 'Reduce boilerplate setup latency. Standardize your function signatures and input parsing in the first 15 seconds.',
        actionableDrill: 'Practice 5 blind start drills focusing strictly on 0 to 50 keystroke speed.',
      });
    } else {
      // 2100 Grandmaster
      recommendations.push({
        category: 'TYPING',
        title: 'Streamlined Memory Invariants',
        description: 'At 2100+ ELO, allocations inside hot loops degrade runtime percentiles. Pre-allocate or use bitwise primitives.',
        actionableDrill: 'Benchmark branchless bit manipulation alternatives to conditional branches.',
      });
      recommendations.push({
        category: 'PACING',
        title: 'Grandmaster Architectural Blueprinting',
        description: 'Take 15-20 seconds upfront to prove algorithmic correctness before placing a single character.',
        actionableDrill: 'Practice dry-running example edge cases by hand with tape diagrams.',
      });
    }

    // Readiness score calculation
    let readinessScore = Math.min(100, Math.round(playerPassedRatio * 50 + (wpmDiff > 0 ? 25 : 10) + (backspaceRatio < 8 ? 25 : 10)));
    if (matchOutcome === 'VICTORY') readinessScore = Math.max(75, readinessScore);

    const summaryVerdict =
      matchOutcome === 'VICTORY'
        ? `Triumph against ${ghostProfile.displayName} (${ghost.nominalElo} ELO)! Your execution and speed outpaced the ghost's historical trajectory.`
        : matchOutcome === 'DEFEAT'
          ? `Defeated by ${ghostProfile.displayName} (${ghost.nominalElo} ELO). Review the coaching debrief to eliminate typing and algorithmic bottlenecks.`
          : `Evenly contested draw against ${ghostProfile.displayName} (${ghost.nominalElo} ELO). Both competitors completed identical test suites.`;

    return {
      sessionId,
      battleId,
      matchOutcome,
      playerElo: player.userElo,
      ghostElo: ghost.nominalElo,
      estimatedEloDelta,
      summaryVerdict,
      comparativeMetrics: {
        planningPhase: {
          playerPlanningMs: player.timeToFirstKeystrokeMs,
          ghostPlanningMs: ghost.timeToFirstKeystrokeMs,
          verdict: planningVerdict,
        },
        typingVelocity: {
          playerWpm: player.averageWpm,
          ghostWpm: ghost.averageWpm,
          verdict: velocityVerdict,
        },
        errorRecovery: {
          playerBackspaces: player.backspaceCount,
          ghostBackspaces: ghost.backspaceCount,
          backspaceRatio: Math.round(backspaceRatio * 10) / 10,
          verdict: errorVerdict,
        },
        testExecutionCadence: {
          playerTestRuns: player.testRunsCount,
          ghostTestRuns: ghost.testRunsCount,
          verdict: testVerdict,
        },
        algorithmicComplexity: {
          playerEstimatedComplexity: playerPassedRatio === 1 ? 'O(N) Optimal' : 'O(N^2) Brute Force',
          ghostComplexity: ghost.algorithmicComplexity,
          optimalityScore: playerPassedRatio === 1 ? 95 : 65,
        },
      },
      coachingRecommendations: recommendations,
      bracketReadinessScore: readinessScore,
      generatedAt: new Date().toISOString(),
    };
  }
}
