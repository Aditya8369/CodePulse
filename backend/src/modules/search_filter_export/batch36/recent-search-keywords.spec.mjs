import test from 'node:test';
import assert from 'node:assert/strict';
import { RecentSearchKeywordsService } from './recent-search-keywords.service.ts';

test('RecentSearchKeywordsService [L2-SEARCH-FILTER-EXPORT-009]', async (t) => {
  const service = new RecentSearchKeywordsService();

  await t.test('stores maximum 5 recent unique searches preserving case', () => {
    ['GraphQL', 'REST', 'grpc', 'websocket', 'kafka', 'redis'].forEach(s => service.saveSearch(s));
    const recent = service.getRecentSearches();
    assert.equal(recent.length, 5);
    assert.equal(recent[0], 'redis');
    assert.equal(recent[4], 'REST'); // 'GraphQL' pushed out
  });

  await t.test('clears history completely', () => {
    service.clearSearches();
    assert.deepEqual(service.getRecentSearches(), []);
  });
});
