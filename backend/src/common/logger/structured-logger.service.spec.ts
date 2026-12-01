import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';
import { StructuredLoggerService, Rfc5424LogRecord } from './structured-logger.service';

describe('StructuredLoggerService (Issue #414)', () => {
  let captured: Array<{ line: string; isError: boolean }>;
  let logger: StructuredLoggerService;

  beforeEach(() => {
    captured = [];
    logger = new StructuredLoggerService(undefined, 'codepulse-backend-test', (line, isError) => {
      captured.push({ line, isError });
    });
  });

  it('outputs RFC 5424 structured JSON logs with required correlation and metadata fields', () => {
    logger.log('WebSocket battle room initialized', { roomId: 'room-42', players: 2 }, 'BattlesGateway');

    expect(captured).toHaveLength(1);
    expect(captured[0].isError).toBe(false);

    const parsed = JSON.parse(captured[0].line) as Rfc5424LogRecord;
    expect(parsed.version).toBe(1);
    expect(parsed.level).toBe('INFO');
    expect(parsed.severityCode).toBe(6);
    expect(parsed.facility).toBe('local0');
    expect(parsed.service).toBe('codepulse-backend-test');
    expect(parsed.context).toBe('BattlesGateway');
    expect(parsed.message).toBe('WebSocket battle room initialized');
    expect(parsed.metadata).toEqual({ roomId: 'room-42', players: 2 });
    expect(typeof parsed.timestamp).toBe('string');
    expect(Number.isNaN(Date.parse(parsed.timestamp))).toBe(false);
  });

  it('automatically propagates AsyncLocalStorage traceId, spanId, and userId across async boundaries', async () => {
    await logger.runWithContext(
      {
        traceId: '4bf92f3577b34da6a3ce929d0e0e4736',
        spanId: '00f067aa0ba902b7',
        userId: 'user-777',
        requestId: 'req-999',
      },
      async () => {
        await Promise.resolve();
        logger.warn('Latency approaching threshold', { latencyMs: 420 }, 'LatencyMonitor');
      },
    );

    expect(captured).toHaveLength(1);
    const parsed = JSON.parse(captured[0].line) as Rfc5424LogRecord;
    expect(parsed.level).toBe('WARN');
    expect(parsed.severityCode).toBe(4);
    expect(parsed.traceId).toBe('4bf92f3577b34da6a3ce929d0e0e4736');
    expect(parsed.spanId).toBe('00f067aa0ba902b7');
    expect(parsed.userId).toBe('user-777');
    expect(parsed.metadata).toEqual({ latencyMs: 420, requestId: 'req-999' });
  });

  it('automatically masks PII, emails, Bearer tokens, GitHub PATs, and password metadata', () => {
    const fakePat = 'ghp_1234567890abcdef1234567890abcdef1234';
    logger.error(
      `Auth failed for dev@example.com with Authorization: Bearer super.secret.jwt and ${fakePat}`,
      {
        password: 'MySecretPassword123!',
        authorization: 'Bearer anotherSecretToken999',
        nested: {
          api_key: 'live-secret-api-key-value',
          safeField: 'battle-101',
        },
      },
      'AuthController',
    );

    expect(captured).toHaveLength(1);
    expect(captured[0].isError).toBe(true);

    const raw = captured[0].line;
    expect(raw).not.toContain('dev@example.com');
    expect(raw).not.toContain('super.secret.jwt');
    expect(raw).not.toContain(fakePat);
    expect(raw).not.toContain('MySecretPassword123!');
    expect(raw).not.toContain('anotherSecretToken999');
    expect(raw).not.toContain('live-secret-api-key-value');

    const parsed = JSON.parse(raw) as Rfc5424LogRecord;
    expect(parsed.severityCode).toBe(3);
    expect(parsed.message).toContain('[REDACTED:');
    expect((parsed.metadata as Record<string, unknown>).password).toContain('[REDACTED:password:');
    expect(
      ((parsed.metadata as Record<string, unknown>).nested as Record<string, unknown>).safeField,
    ).toBe('battle-101');
  });

  it('provides pre-configured Grafana LogCLI search queries and valid Promtail YAML config', () => {
    const queries = logger.getGrafanaLogCliQueries();
    expect(queries.length).toBeGreaterThanOrEqual(3);
    expect(queries.some((q) => q.name === 'error-rate-5m' && q.command.includes('logcli'))).toBe(
      true,
    );

    const promtailPath = path.resolve(
      __dirname,
      '../../../../deploy/loki/promtail-config.yaml',
    );
    expect(fs.existsSync(promtailPath)).toBe(true);
    const parsedYaml = yaml.load(fs.readFileSync(promtailPath, 'utf8')) as {
      clients: Array<{ url: string }>;
      scrape_configs: Array<{ job_name: string; pipeline_stages: unknown[] }>;
    };

    expect(parsedYaml.clients[0].url).toContain('/loki/api/v1/push');
    expect(parsedYaml.scrape_configs.length).toBeGreaterThanOrEqual(1);
    expect(parsedYaml.scrape_configs[0].job_name).toBe('codepulse-backend-json');
  });
});
