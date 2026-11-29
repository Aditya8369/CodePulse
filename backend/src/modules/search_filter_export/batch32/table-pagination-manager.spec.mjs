import test from 'node:test';
import assert from 'node:assert/strict';
import { TablePaginationManager } from './table-pagination-manager.service.ts';

test('TablePaginationManager [L2-SEARCH-FILTER-EXPORT-056]', async (t) => {
  const manager = new TablePaginationManager();

  await t.test('calculates pages and clamps invalid page sizes to 10', () => {
    const meta = manager.calculatePagination(120, 2, 25);
    assert.equal(meta.totalPages, 5);
    assert.equal(meta.startIndex, 25);
    assert.equal(meta.endIndex, 50);

    const fallback = manager.calculatePagination(55, 1, 999);
    assert.equal(fallback.pageSize, 10);
    assert.equal(fallback.totalPages, 6);
  });

  await t.test('handles empty dataset safely', () => {
    const empty = manager.calculatePagination(0, 5, 25);
    assert.equal(empty.totalItems, 0);
    assert.equal(empty.currentPage, 1);
    assert.equal(empty.totalPages, 1);
    assert.deepEqual(manager.paginateItems([], 1, 25), []);
  });
});
