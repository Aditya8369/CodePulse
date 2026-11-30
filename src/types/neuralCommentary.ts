export type CommentatorPersona = 'hype_caster' | 'technical_analyst';

export type EmotionTone = 'analytical' | 'excited' | 'tense' | 'climax' | 'empathetic';

export type MomentumTier = 'calm' | 'building' | 'intense' | 'overdrive';

export type SoundEffectCue =
    | 'none'
    | 'test_pass_chime'
    | 'test_fail_buzzer'
    | 'elo_swing_whoosh'
    | 'ast_mutation_ping'
    | 'crowd_roar';

export interface BattleTelemetryEvent {
    matchId: string;
    timestamp: number;
    competitorId: 'A' | 'B';
    competitorHandle: string;
    eventType:
    | 'ast_mutation_diff'
    | 'unit_test_result'
    | 'typing_cadence_surge'
    | 'elo_probability_swing';
    payload: {
        // AST mutation diffs
        symbolName?: string;
        mutationSummary?: string;
        complexityDelta?: number;
        // Unit test pass/fail
        passedCount?: number;
        totalCount?: number;
        newlyFailedTest?: string;
        // Typing cadence surges
        wpm?: number;
        baselineWpm?: number;
        // ELO probability swings
        winProbA?: number; // 0.0 -> 1.0
        previousWinProbA?: number;
    };
}

export interface CommentaryStreamChunk {
    sequence: number;
    matchId: string;
    persona: CommentatorPersona;
    speakerName: string;
    emotion: EmotionTone;
    textDelta: string;
    fullText: string;
    isFinal: boolean;
    latencyMs: number;
    prosody: {
        pitchRate: number; // 0.85 -> 1.35
        speakingRate: number; // 0.90 -> 1.30
        gain: number; // 0.5 -> 1.0
    };
    audioCue: {
        momentumTier: MomentumTier;
        sfx: SoundEffectCue;
        crowdCheerIntensity: number; // 0.0 -> 1.0
    };
}