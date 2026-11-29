import test from 'node:test';
import assert from 'node:assert/strict';
import { DebounceAriaStatusService } from './debounce-aria-status.service.ts';

test('DebounceAriaStatusService [L2-SEARCH-FILTER-EXPORT-031]', async (t) => {
  const service = new DebounceAriaStatusService();

  await t.test('announces pending search and completion results', () => {
    assert.equal(service.getSearchStatusAnnouncement(true, 0, 'rust'), 'Searching for "rust"...');
    assert.equal(service.getSearchStatusAnnouncement(false, 15, 'rust'), 'Found 15 results for "rust".');
    assert.equal(service.getSearchStatusAnnouncement(false, 1, 'rust'), 'Found 1 result for "rust".');
    assert.equal(service.getSearchStatusAnnouncement(false, 50, ''), 'Search cleared. Showing 50 repositories.');
  });
});
