import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';
import { Request, Response } from 'express';
import { CanaryMiddleware } from './canary.middleware';

describe('CanaryMiddleware & Argo/NGINX Manifest (Issue #413)', () => {
  let middleware: CanaryMiddleware;

  beforeEach(() => {
    middleware = new CanaryMiddleware(0.01, 500, 15);
  });

  it('routes requests deterministically via x-canary-tester header and cp_canary=1 cookie', () => {
    const headerDecision = middleware.resolveRequestTrack({
      headers: { 'x-canary-tester': 'true' },
    });
    expect(headerDecision.track).toBe('canary');
    expect(headerDecision.reason).toBe('header_override');

    const cookieDecision = middleware.resolveRequestTrack({
      headers: { cookie: 'session=abc; cp_canary=1; theme=dark' },
    });
    expect(cookieDecision.track).toBe('canary');
    expect(cookieDecision.reason).toBe('cookie_override');
  });

  it('splits live traffic deterministically around configured canary percentage and injects headers', () => {
    middleware.startRollout();
    expect(middleware.getState().trafficWeight).toBe(5);

    let canaryHits = 0;
    const total = 1000;
    for (let i = 0; i < total; i++) {
      const res = middleware.resolveRequestTrack({
        headers: { 'x-request-id': `req-${i}` },
      });
      if (res.track === 'canary') canaryHits++;
    }
    expect(canaryHits).toBeGreaterThan(20);
    expect(canaryHits).toBeLessThan(90);

    const headersSet: Record<string, string> = {};
    const mockReq = { headers: { 'x-canary-tester': 'true' } } as unknown as Request;
    const mockRes = {
      setHeader: (k: string, v: string) => {
        headersSet[k] = v;
      },
    } as unknown as Response;
    const next = jest.fn();

    middleware.use(mockReq, mockRes, next);
    expect(next).toHaveBeenCalledTimes(1);
    expect(headersSet['x-codepulse-release-track']).toBe('canary');
    expect(headersSet['x-codepulse-canary-weight']).toBe('5');
  });

  it('triggers immediate auto-rollback when 5xx error rate > 1% or p99 latency > 500ms', () => {
    middleware.startRollout();
    const errorRollback = middleware.evaluateTelemetry({
      totalRequests: 1000,
      error5xxCount: 15, // 1.5% > 1%
      p99LatencyMs: 180,
    });
    expect(errorRollback.rolledBack).toBe(true);
    expect(errorRollback.phase).toBe('ROLLED_BACK');
    expect(errorRollback.trafficWeight).toBe(0);

    middleware.startRollout();
    const latencyRollback = middleware.evaluateTelemetry({
      totalRequests: 1000,
      error5xxCount: 2,
      p99LatencyMs: 620, // > 500ms
    });
    expect(latencyRollback.rolledBack).toBe(true);
    expect(latencyRollback.trafficWeight).toBe(0);
  });

  it('progressively promotes healthy canary 5% -> 25% -> 50% -> 100% and validates k8s manifest', () => {
    middleware.startRollout();

    const step25 = middleware.evaluateTelemetry({
      totalRequests: 5000,
      error5xxCount: 5, // 0.1%
      p99LatencyMs: 140,
      greenDurationMinutes: 15,
    });
    expect(step25.phase).toBe('CANARY_25_PERCENT');
    expect(step25.trafficWeight).toBe(25);

    const step50 = middleware.evaluateTelemetry({
      totalRequests: 5000,
      error5xxCount: 4,
      p99LatencyMs: 135,
      greenDurationMinutes: 15,
    });
    expect(step50.phase).toBe('CANARY_50_PERCENT');
    expect(step50.trafficWeight).toBe(50);

    const promoted = middleware.evaluateTelemetry({
      totalRequests: 5000,
      error5xxCount: 2,
      p99LatencyMs: 120,
      greenDurationMinutes: 15,
    });
    expect(promoted.phase).toBe('PROMOTED');
    expect(promoted.trafficWeight).toBe(100);
    expect(promoted.promoted).toBe(true);

    const manifestPath = path.resolve(
      __dirname,
      '../../../../deploy/k8s/canary-ingress.yaml',
    );
    expect(fs.existsSync(manifestPath)).toBe(true);
    const docs = yaml.loadAll(fs.readFileSync(manifestPath, 'utf8')) as Array<{
      kind: string;
      metadata: { annotations?: Record<string, string> };
    }>;
    expect(docs.length).toBe(4);
    const canaryIngress = docs.find((d) => d.kind === 'Ingress' && d.metadata.annotations?.['nginx.ingress.kubernetes.io/canary'] === 'true');
    expect(canaryIngress?.metadata.annotations?.['nginx.ingress.kubernetes.io/canary-weight']).toBe('5');
    expect(canaryIngress?.metadata.annotations?.['nginx.ingress.kubernetes.io/canary-by-header']).toBe('x-canary-tester');
  });
});
