import test from 'node:test';
import assert from 'node:assert/strict';
import { MultiSelectPillFilterManager } from './multi-select-pill-filter-manager.service.ts';

test('MultiSelectPillFilterManager [L2-SEARCH-FILTER-EXPORT-054]', async (t) => {
  const manager = new MultiSelectPillFilterManager();

  await t.test('toggles pills and retrieves active array', () => {
    assert.equal(manager.togglePill('TypeScript'), true);
    assert.equal(manager.togglePill('React'), true);
    assert.equal(manager.togglePill('TypeScript'), false); // toggled off
    assert.deepEqual(manager.getSelectedPills(), ['React']);
  });

  await t.test('filters items matching any selected pill', () => {
    manager.setSelected(['Rust', 'Go']);
    const items = [
      { id: 1, tags: ['Rust', 'Backend'] },
      { id: 2, tags: ['Python'] },
      { id: 3, tags: ['Go'] }
    ];
    const filtered = manager.filterByPills(items, i => i.tags);
    assert.equal(filtered.length, 2);
    assert.equal(filtered[0].id, 1);
    assert.equal(filtered[1].id, 3);
  });
});
