import test from 'node:test';
import assert from 'node:assert/strict';
import { CmdkCoverageVerifierService } from './cmdk-coverage-verifier.service.ts';

test('CmdkCoverageVerifierService [L2-SEARCH-FILTER-EXPORT-045]', async (t) => {
  const verifier = new CmdkCoverageVerifierService();

  await t.test('verifies command registration across categories', () => {
    const cmds = ['nav-home', 'nav-dash', 'theme-dark', 'action-deploy'];
    const res = verifier.verifyActionRegistry(cmds, ['NAVIGATION', 'THEME', 'ACTION']);
    assert.equal(res.hasAllCategories, true);
    assert.equal(res.registeredCount, 4);
  });

  await t.test('flags missing command categories', () => {
    const cmds = ['nav-home'];
    const res = verifier.verifyActionRegistry(cmds, ['NAVIGATION', 'THEME']);
    assert.equal(res.hasAllCategories, false);
    assert.deepEqual(res.missingCategories, ['THEME']);
  });
});
