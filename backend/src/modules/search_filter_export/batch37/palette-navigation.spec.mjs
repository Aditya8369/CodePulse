import test from 'node:test';
import assert from 'node:assert/strict';
import { PaletteNavigationService } from './palette-navigation.service.ts';

test('PaletteNavigationService [L2-SEARCH-FILTER-EXPORT-005]', async (t) => {
  const service = new PaletteNavigationService();

  await t.test('filters navigation commands by keyword', () => {
    const dash = service.filterCommands('dash');
    assert.equal(dash.length, 1);
    assert.equal(dash[0].id, 'dash');

    const all = service.filterCommands('');
    assert.equal(all.length, 4);
  });
});
