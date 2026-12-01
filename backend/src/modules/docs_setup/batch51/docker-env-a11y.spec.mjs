import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DockerEnvA11yService } from './docker-env-a11y.service.ts';

test('DockerEnvA11yService [L1-DOCS-SETUP-032]', async (t) => {
  const service = new DockerEnvA11yService();
  const sample = `| Variable | Description | Default |
|---|---|---|
| DATABASE_URL | Postgres connection string | required |
| REDIS_URL | Redis host URL | required |`;

  await t.test('verifies accessible environment matrix table', () => {
    const res = service.verifyDockerEnvMatrixA11y(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasAccessibleTable, true);
    assert.equal(res.hasRequiredEnvVars, true);
  });
});
