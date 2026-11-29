import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DockerEnvMatrixVerifierService } from './docker-env-matrix-verifier.service.ts';

test('DockerEnvMatrixVerifierService [L1-DOCS-SETUP-042]', async (t) => {
  const service = new DockerEnvMatrixVerifierService();
  const matrix = '| Variable | Required |\n| DATABASE_URL | Yes |\n| JWT_SECRET | Yes |\n| REDIS_URL | Yes |';

  await t.test('verifies docker environment variable matrix documentation', () => {
    const res = service.verifyEnvMatrix(matrix);
    assert.equal(res.isValid, true);
  });
});
