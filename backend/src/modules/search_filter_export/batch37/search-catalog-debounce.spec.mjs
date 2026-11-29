import test from 'node:test';
import assert from 'node:assert/strict';
import { SearchCatalogDebounceService } from './search-catalog-debounce.service.ts';

test('SearchCatalogDebounceService [L2-SEARCH-FILTER-EXPORT-001]', async (t) => {
  const service = new SearchCatalogDebounceService();

  await t.test('debounces callback execution', async () => {
    const debouncer = service.createDebouncer(50);
    let count = 0;
    debouncer.run(() => { count++; });
    debouncer.run(() => { count++; });
    debouncer.run(() => { count++; });

    await new Promise(r => setTimeout(r, 80));
    assert.equal(count, 1);
  });
});
