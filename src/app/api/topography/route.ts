import { NextRequest, NextResponse } from 'next/server';
import path from 'node:path';
import { buildTopographyGraph } from '@/lib/topography/analyser';
import type { LiveTelemetryPayload } from '@/types/topography';

// In-memory live developer cursor & test-failure state (can be synced via Socket.IO or CI webhook)
const liveTelemetry: Required<LiveTelemetryPayload> = {
    cursors: {},
    failedModules: [],
};

export async function GET(request: NextRequest) {
    try {
        const repoParam = request.nextUrl.searchParams.get('repoPath');
        const targetDir = repoParam ? path.resolve(repoParam) : process.cwd();

        const graph = await buildTopographyGraph(targetDir, liveTelemetry);
        return NextResponse.json(graph, { status: 200 });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown topography error';
        return NextResponse.json(
            { error: 'Failed to analyze repository topography', details: message },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = (await request.json()) as LiveTelemetryPayload;
        if (body.cursors && typeof body.cursors === 'object') {
            liveTelemetry.cursors = { ...liveTelemetry.cursors, ...body.cursors };
        }
        if (Array.isArray(body.failedModules)) {
            liveTelemetry.failedModules = body.failedModules;
        }
        return NextResponse.json({ ok: true, telemetry: liveTelemetry }, { status: 200 });
    } catch {
        return NextResponse.json({ error: 'Invalid telemetry payload' }, { status: 400 });
    }
}