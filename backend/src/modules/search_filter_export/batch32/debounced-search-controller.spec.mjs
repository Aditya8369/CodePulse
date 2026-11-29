import test from 'node:test';
import assert from 'node:assert/strict';
import { DebouncedSearchController } from './debounced-search-controller.service.ts';

test('DebouncedSearchController [L2-SEARCH-FILTER-EXPORT-051]', async (t) => {
  const controller = new DebouncedSearchController(50);

  await t.test('debounces rapid search inputs', async () => {
    let executed = '';
    controller.schedule('q1', q => { executed = q; });
    controller.schedule('q2', q => { executed = q; });
    controller.schedule('q3', q => { executed = q; });

    assert.equal(controller.isPending(), true);
    await new Promise(r => setTimeout(r, 80));
    assert.equal(executed, 'q3');
    assert.equal(controller.isPending(), false);
  });

  await t.test('cancels pending debounce on demand', async () => {
    let executed = '';
    controller.schedule('cancel-me', q => { executed = q; });
    controller.cancel();
    assert.equal(controller.isPending(), false);
    await new Promise(r => setTimeout(r, 80));
    assert.equal(executed, '');
  });
});
