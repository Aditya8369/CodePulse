import { NextRequest, NextResponse } from 'next/server';
import {
    ingestDeveloperTelemetry,
    loadPropertyGraphSnapshot,
} from '@/lib/graph/neo4jPropertyGraph';
import { buildDeveloperIntelligenceReport } from '@/lib/graph/gnnEmbeddingEngine';
import type { DeveloperTelemetryPayload } from '@/types/skillGraph';

export async function GET(request: NextRequest) {
    try {
        const developerId =
            request.nextUrl.searchParams.get('developerId') || 'dev_abhi_01';
        const snapshot = loadPropertyGraphSnapshot();
        const report = buildDeveloperIntelligenceReport(developerId, snapshot);

        return NextResponse.json(
            {
                report,
                cohort: snapshot.developers.map((d) => ({
                    developerId: d.developerId,
                    handle: d.handle,
                    fullName: d.fullName,
                    roleTitle: d.roleTitle,
                })),
            },
            { status: 200 }
        );
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to compute GNN skill graph';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = (await request.json()) as Partial<DeveloperTelemetryPayload>;

        if (
            !body.developerId ||
            !body.handle ||
            !Array.isArray(body.conceptTelemetry)
        ) {
            return NextResponse.json(
                { error: 'Missing required developerId, handle, or conceptTelemetry array' },
                { status: 400 }
            );
        }

        const normalizedPayload: DeveloperTelemetryPayload = {
            developerId: body.developerId,
            handle: body.handle,
            fullName: body.fullName || body.handle,
            roleTitle: body.roleTitle || 'Software Engineer',
            prReviewThoroughness: body.prReviewThoroughness ?? 0.8,
            commitCadencePerWeek: body.commitCadencePerWeek ?? 20,
            debuggingVelocityScore: body.debuggingVelocityScore ?? 0.8,
            conceptTelemetry: body.conceptTelemetry,
        };

        const ingestion = await ingestDeveloperTelemetry(normalizedPayload);
        const report = buildDeveloperIntelligenceReport(normalizedPayload.developerId);

        return NextResponse.json({ ingestion, report }, { status: 200 });
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Telemetry ingestion failed';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}