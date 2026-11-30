import { NextRequest, NextResponse } from 'next/server';
import { generateSemanticDiffReport } from '@/lib/semantic-diff/treeSitterEngine';
import type { SemanticDiffFileInput } from '@/types/semanticDiff';

export async function POST(request: NextRequest) {
    try {
        const body = (await request.json()) as { files?: SemanticDiffFileInput[] };

        if (!Array.isArray(body.files) || body.files.length === 0) {
            return NextResponse.json(
                { error: 'Request body must include a non-empty `files` array.' },
                { status: 400 }
            );
        }

        const report = await generateSemanticDiffReport(body.files);
        return NextResponse.json(report, { status: 200 });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Semantic diff analysis failed';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}