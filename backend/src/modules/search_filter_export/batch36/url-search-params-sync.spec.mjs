import test from 'node:test';
import assert from 'node:assert/strict';
import { UrlSearchParamsSyncService } from './url-search-params-sync.service.ts';

test('UrlSearchParamsSyncService [L2-SEARCH-FILTER-EXPORT-007]', async (t) => {
  const service = new UrlSearchParamsSyncService();

  await t.test('parses and builds URL query string roundtrip', () => {
    const qs = service.buildQueryString({ search: 'query', page: 2, empty: '' });
    assert.equal(qs, '?search=query&page=2');

    const parsed = service.parseQueryString(qs);
    assert.equal(parsed.search, 'query');
    assert.equal(parsed.page, '2');
    assert.equal(parsed.empty, undefined);
  });
});
