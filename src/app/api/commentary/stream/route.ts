import { NextRequest } from 'next/server';
import { streamCommentaryChunks } from '@/lib/commentary/commentaryAgent';
import type { BattleTelemetryEvent, CommentatorPersona } from '@/types/neuralCommentary';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
    const body = (await request.json()) as {
        event?: BattleTelemetryEvent;
        preferredPersona?: CommentatorPersona;
    };

    if (!body.event || !body.event.matchId) {
        return new Response(JSON.stringify({ error: 'Missing BattleTelemetryEvent payload' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
        async start(controller) {
            try {
                for await (const chunk of streamCommentaryChunks(body.event!, body.preferredPersona)) {
                    controller.enqueue(encoder.encode(`${JSON.stringify(chunk)}\n`));
                }
            } catch (err) {
                const msg = err instanceof Error ? err.message : 'Commentary stream error';
                controller.enqueue(encoder.encode(`${JSON.stringify({ error: msg })}\n`));
            } finally {
                controller.close();
            }
        },
    });

    return new Response(stream, {
        status: 200,
        headers: {
            'Content-Type': 'application/x-ndjson; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
        },
    });
}