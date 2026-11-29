import test from 'node:test';
import assert from 'node:assert/strict';
import { PaginationA11yService } from './pagination-a11y.service.ts';

test('PaginationA11yService [L2-SEARCH-FILTER-EXPORT-036]', async (t) => {
  const service = new PaginationA11yService();

  await t.test('generates accessible combobox attributes for page size selector', () => {
    const attrs = service.getPageSizeSelectAttributes(25, 'repos-table');
    assert.equal(attrs['role'], 'combobox');
    assert.equal(attrs['aria-controls'], 'repos-table');
    assert.ok(attrs['aria-label'].includes('Currently 25 items'));
  });

  await t.test('generates accessible pagination nav metadata', () => {
    const nav = service.getPaginationNavAttributes(2, 5);
    assert.equal(nav['role'], 'navigation');
    assert.equal(nav['aria-label'], 'Pagination navigation. Current page 2 of 5.');
  });
});
