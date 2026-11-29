import test from 'node:test';
import assert from 'node:assert/strict';
import { LanguageFilterPillsService } from './language-filter-pills.service.ts';

test('LanguageFilterPillsService [L2-SEARCH-FILTER-EXPORT-004]', async (t) => {
  const service = new LanguageFilterPillsService();

  await t.test('toggles pills and resets state', () => {
    assert.equal(service.toggle('Python'), true);
    assert.equal(service.toggle('Go'), true);
    assert.equal(service.toggle('Python'), false);
    assert.deepEqual(service.getPills(), ['Go']);
    service.reset();
    assert.deepEqual(service.getPills(), []);
  });
});
