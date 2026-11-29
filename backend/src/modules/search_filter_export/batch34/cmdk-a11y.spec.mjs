import test from 'node:test';
import assert from 'node:assert/strict';
import { CmdkA11yService } from './cmdk-a11y.service.ts';

test('CmdkA11yService [L2-SEARCH-FILTER-EXPORT-035]', async (t) => {
  const service = new CmdkA11yService();

  await t.test('generates accessible modal dialog attributes', () => {
    const openAttrs = service.getPaletteModalAttributes(true);
    assert.equal(openAttrs['role'], 'dialog');
    assert.equal(openAttrs['aria-modal'], true);
    assert.equal(openAttrs['aria-hidden'], false);
  });

  await t.test('generates clear empty results screen reader announcement', () => {
    const msg = service.getEmptySearchAnnouncement('unknown-action');
    assert.equal(msg, 'No commands found matching "unknown-action". Try a different search.');
  });
});
