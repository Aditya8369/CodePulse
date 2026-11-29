import test from 'node:test';
import assert from 'node:assert/strict';
import { AccessibleUrlStateAnnouncerService } from './accessible-url-state-announcer.service.ts';

test('AccessibleUrlStateAnnouncerService [L2-SEARCH-FILTER-EXPORT-037]', async (t) => {
  const announcer = new AccessibleUrlStateAnnouncerService();

  await t.test('generates comprehensive semantic screen-reader route description', () => {
    const msg1 = announcer.generateRouteStateAnnouncement('kubernetes', 2, 3);
    assert.equal(msg1, 'Search results for "kubernetes", with 2 filters applied, on page 3.');

    const msg2 = announcer.generateRouteStateAnnouncement('', 0, 1);
    assert.equal(msg2, 'Showing all repositories.');
  });
});
