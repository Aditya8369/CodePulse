'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { FlamegraphRect } from '@/types/memoryProfiler';

interface WebGLFlamegraphCanvasProps {
    rects: FlamegraphRect[];
    onSelectLine?: (lineNumber: number, filePath: string) => void;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 aPosition;
  attribute vec3 aColor;
  varying vec3 vColor;

  void main() {
    vColor = aColor;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;

  void main() {
    gl_FragColor = vec4(vColor, 1.0);
  }
`;

export default function WebGLFlamegraphCanvas({
    rects,
    onSelectLine,
}: WebGLFlamegraphCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [zoomRange, setZoomRange] = useState<[number, number]>([0, 1]);
    const [hoveredRect, setHoveredRect] = useState<FlamegraphRect | null>(null);

    const visibleRects = useMemo(() => {
        const [zStart, zEnd] = zoomRange;
        const span = Math.max(1e-5, zEnd - zStart);
        return rects
            .filter((r) => r.x1 > zStart && r.x0 < zEnd)
            .map((r) => ({
                ...r,
                vx0: Math.max(0, (r.x0 - zStart) / span),
                vx1: Math.min(1, (r.x1 - zStart) / span),
            }));
    }, [rects, zoomRange]);

    const maxDepth = useMemo(
        () => Math.max(4, ...rects.map((r) => r.depth + 1)),
        [rects]
    );

    // Render all visible flamegraph bars in a single batched WebGL draw call
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext('webgl', { antialias: true });
        if (!gl) return;

        const compileShader = (type: number, source: string) => {
            const shader = gl.createShader(type)!;
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            return shader;
        };

        const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
        const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        const program = gl.createProgram()!;
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.useProgram(program);

        const rowHeightNdc = 1.85 / maxDepth;
        const padX = 0.003;
        const padY = 0.012;

        // 6 vertices per quad * (2 pos + 3 rgb) = 30 floats per frame bar
        const vertices = new Float32Array(visibleRects.length * 30);
        let offset = 0;

        for (const r of visibleRects) {
            const xLeft = r.vx0 * 2 - 1 + padX;
            const xRight = Math.max(xLeft + 0.004, r.vx1 * 2 - 1 - padX);
            const yBottom = -0.95 + r.depth * rowHeightNdc + padY;
            const yTop = yBottom + rowHeightNdc - padY;

            // Thermal flame color ramp: cool cyan/amber -> hot crimson based on allocation heatRatio
            const isSelected = hoveredRect?.id === r.id;
            const red = isSelected ? 1.0 : Math.min(1, 0.25 + r.heatRatio * 0.75);
            const green = isSelected ? 0.92 : Math.max(0.14, 0.72 - r.heatRatio * 0.56);
            const blue = isSelected ? 0.45 : Math.max(0.12, 0.45 - r.heatRatio * 0.35);

            const pushVert = (x: number, y: number) => {
                vertices[offset++] = x;
                vertices[offset++] = y;
                vertices[offset++] = red;
                vertices[offset++] = green;
                vertices[offset++] = blue;
            };

            // Triangle 1
            pushVert(xLeft, yBottom);
            pushVert(xRight, yBottom);
            pushVert(xLeft, yTop);
            // Triangle 2
            pushVert(xLeft, yTop);
            pushVert(xRight, yBottom);
            pushVert(xRight, yTop);
        }

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

        const stride = 5 * Float32Array.BYTES_PER_ELEMENT;
        const posLoc = gl.getAttribLocation(program, 'aPosition');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, stride, 0);

        const colLoc = gl.getAttribLocation(program, 'aColor');
        gl.enableVertexAttribArray(colLoc);
        gl.vertexAttribPointer(colLoc, 3, gl.FLOAT, false, stride, 2 * Float32Array.BYTES_PER_ELEMENT);

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0.025, 0.04, 0.07, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, visibleRects.length * 6);

        return () => {
            gl.deleteBuffer(buffer);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
        };
    }, [visibleRects, maxDepth, hoveredRect]);

    const hitTest = (clientX: number, clientY: number): FlamegraphRect | null => {
        const canvas = canvasRef.current;
        if (!canvas) return null;
        const rect = canvas.getBoundingClientRect();
        const normX = (clientX - rect.left) / rect.width;
        const normY = 1 - (clientY - rect.top) / rect.height; // Bottom-up stack

        const rowHeightNorm = (1.85 / maxDepth) / 2;
        const depth = Math.floor((normY - 0.025) / rowHeightNorm);

        return (
            visibleRects.find(
                (r) => r.depth === depth && normX >= r.vx0 && normX <= r.vx1
            ) || null
        );
    };

    return (
        <div className="space-y-2 rounded-xl border border-slate-800 bg-[#060a12] p-4">
            <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-300">
                    WebGL V8 + eBPF Allocation Flamegraph (Click frame to zoom)
                </span>
                {(zoomRange[0] > 0 || zoomRange[1] < 1) && (
                    <button
                        type="button"
                        onClick={() => setZoomRange([0, 1])}
                        className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-[11px] text-cyan-300 hover:bg-slate-700"
                    >
                        <RotateCcw className="h-3 w-3" /> Reset Zoom
                    </button>
                )}
            </div>

            <div className="relative">
                <canvas
                    ref={canvasRef}
                    width={880}
                    height={240}
                    onPointerMove={(e) => setHoveredRect(hitTest(e.clientX, e.clientY))}
                    onPointerLeave={() => setHoveredRect(null)}
                    onClick={(e) => {
                        const hit = hitTest(e.clientX, e.clientY);
                        if (hit) {
                            setZoomRange([hit.x0, hit.x1]);
                            onSelectLine?.(hit.lineNumber, hit.url);
                        }
                    }}
                    className="h-60 w-full cursor-pointer rounded-lg border border-slate-800/90"
                />

                {hoveredRect && (
                    <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-amber-500/50 bg-slate-950/95 px-3 py-2 text-xs text-slate-100 shadow-lg">
                        <div className="font-mono font-semibold text-amber-300">
                            {hoveredRect.functionName} ({hoveredRect.url}:{hoveredRect.lineNumber})
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-slate-300">
                            Self: {(hoveredRect.selfBytes / 1024).toFixed(1)} KB • Total:{' '}
                            {(hoveredRect.totalBytes / 1024).toFixed(1)} KB
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}