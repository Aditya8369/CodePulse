import test from 'node:test';
import assert from 'node:assert/strict';
import { RepositoryPaginationService } from './repository-pagination.service.ts';

test('RepositoryPaginationService [L2-SEARCH-FILTER-EXPORT-006]', async (t) => {
  const service = new RepositoryPaginationService();

  await t.test('computes pagination slice bounds correctly', () => {
    const res = service.getSliceBounds(85, 2, 25);
    assert.equal(res.page, 2);
    assert.equal(res.totalPages, 4);
    assert.equal(res.start, 25);
    assert.equal(res.end, 50);

    const fallback = service.getSliceBounds(50, 1, 99);
    assert.equal(fallback.perPage, 10);
  });
});
