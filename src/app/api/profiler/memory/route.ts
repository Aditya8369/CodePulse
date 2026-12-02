import { NextRequest, NextResponse } from 'next/server';
import {
    getOrSeedMemoryReport,
    ingestAndAnalyzeMemoryBatch,
} from '@/lib/profiler/memoryTelemetryEngine';
import type { SandboxMemoryBatch } from '@/types/memoryProfiler';

export async function GET(request: NextRequest) {
    try {
        const runId = request.nextUrl.searchParams.get('runId') || 'run_live_904';
        const report = getOrSeedMemoryReport(runId);
        return NextResponse.json(report, { status: 200 });
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load memory profile';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const batch = (await request.json()) as Partial<SandboxMemoryBatch>;

        if (!batch.runId || !Array.isArray(batch.ebpfEvents)) {
            return NextResponse.json(
                { error: 'Payload must include `runId` and `ebpfEvents` array.' },
                { status: 400 }
            );
        }

        const report = ingestAndAnalyzeMemoryBatch({
            runId: batch.runId,
            filePath: batch.filePath || 'sandbox.ts',
            v8Profile: batch.v8Profile,
            ebpfEvents: batch.ebpfEvents,
        });

        return NextResponse.json(report, { status: 200 });
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Memory telemetry ingestion failed';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}