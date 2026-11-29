import test from 'node:test';
import assert from 'node:assert/strict';
import { SearchUrlParamsSynchronizer } from './search-url-params-synchronizer.service.ts';

test('SearchUrlParamsSynchronizer [L2-SEARCH-FILTER-EXPORT-057]', async (t) => {
  const sync = new SearchUrlParamsSynchronizer();

  await t.test('serializes state into query string omitting defaults', () => {
    const q1 = sync.serialize({ q: 'react', page: 1, lang: 'all' });
    assert.equal(q1, '?q=react');

    const q2 = sync.serialize({ q: 'redux', page: 3, lang: 'typescript', tags: ['state', 'ui'] });
    assert.equal(q2, '?q=redux&lang=typescript&page=3&tags=state%2Cui');

    assert.equal(sync.serialize({}), '');
  });

  await t.test('deserializes query string back to state', () => {
    const parsed = sync.deserialize('?q=express&page=2&tags=node,api');
    assert.equal(parsed.q, 'express');
    assert.equal(parsed.page, 2);
    assert.deepEqual(parsed.tags, ['node', 'api']);
  });

  await t.test('handles malformed input gracefully', () => {
    const empty = sync.deserialize('');
    assert.deepEqual(empty, {});
    const invalidPage = sync.deserialize('?page=abc');
    assert.equal(invalidPage.page, undefined);
  });
});
