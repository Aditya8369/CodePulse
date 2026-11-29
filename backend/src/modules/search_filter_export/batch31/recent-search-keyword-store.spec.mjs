import test from 'node:test';
import assert from 'node:assert/strict';
import { RecentSearchKeywordStore } from './recent-search-keyword-store.service.ts';

test('RecentSearchKeywordStore [L2-SEARCH-FILTER-EXPORT-059]', async (t) => {
  const store = new RecentSearchKeywordStore(5);

  await t.test('stores and caps keywords at 5 most recent entries', () => {
    ['react', 'vue', 'angular', 'svelte', 'solid', 'nextjs'].forEach(k => store.addKeyword(k));
    const recent = store.getRecentKeywords();
    assert.equal(recent.length, 5);
    assert.equal(recent[0], 'nextjs');
    assert.equal(recent[4], 'vue'); // 'react' was pruned
  });

  await t.test('deduplicates case-insensitively and hoists to top', () => {
    store.clearKeywords();
    store.addKeyword('NestJS');
    store.addKeyword('GraphQL');
    store.addKeyword('nestjs');
    const recent = store.getRecentKeywords();
    assert.equal(recent.length, 2);
    assert.equal(recent[0], 'nestjs');
    assert.equal(recent[1], 'GraphQL');
  });

  await t.test('removes specific keyword and ignores blank queries', () => {
    store.addKeyword('');
    store.addKeyword('   ');
    assert.equal(store.removeKeyword('GraphQL'), true);
    assert.equal(store.removeKeyword('not-found'), false);
  });
});
