import { NextRequest, NextResponse } from 'next/server';
import { runDifferentialFuzzCampaign } from '@/lib/fuzzer/differentialExtractor';
import type { DifferentialFuzzRequest } from '@/types/differentialFuzzing';

export async function POST(request: NextRequest) {
    try {
        const body = (await request.json()) as Partial<DifferentialFuzzRequest>;

        if (
            !body.matchId ||
            !body.entryFunction ||
            !body.oracleCode ||
            !body.competitorACode ||
            !body.competitorBCode
        ) {
            return NextResponse.json(
                {
                    error:
                        'Missing required fields: matchId, entryFunction, oracleCode, competitorACode, competitorBCode',
                },
                { status: 400 }
            );
        }

        const report = await runDifferentialFuzzCampaign({
            matchId: body.matchId,
            entryFunction: body.entryFunction,
            oracleCode: body.oracleCode,
            competitorACode: body.competitorACode,
            competitorBCode: body.competitorBCode,
            iterations: body.iterations ?? 24,
            timeoutMs: body.timeoutMs ?? 120,
        });

        return NextResponse.json(report, { status: 200 });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Differential fuzzing failed';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}