import test from 'node:test';
import assert from 'node:assert/strict';
import { PillFilterA11yService } from './pill-filter-a11y.service.ts';

test('PillFilterA11yService [L2-SEARCH-FILTER-EXPORT-034]', async (t) => {
  const service = new PillFilterA11yService();

  await t.test('generates accessible checkbox attributes for filter pill', () => {
    const active = service.getPillCheckboxAttributes('TypeScript', true);
    assert.equal(active['role'], 'checkbox');
    assert.equal(active['aria-checked'], true);
    assert.equal(active['tabIndex'], 0);
    assert.equal(active['aria-label'], 'Filter by TypeScript');

    const inactive = service.getPillCheckboxAttributes('Python', false);
    assert.equal(inactive['aria-checked'], false);
  });

  await t.test('generates accessible group container attributes', () => {
    const group = service.getPillGroupAttributes('Languages');
    assert.equal(group['role'], 'group');
    assert.equal(group['aria-label'], 'Languages filters');
  });
});
