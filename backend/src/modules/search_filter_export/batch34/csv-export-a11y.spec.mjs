import test from 'node:test';
import assert from 'node:assert/strict';
import { CsvExportA11yService } from './csv-export-a11y.service.ts';

test('CsvExportA11yService [L2-SEARCH-FILTER-EXPORT-033]', async (t) => {
  const service = new CsvExportA11yService();

  await t.test('updates aria-busy and aria-label during export state', () => {
    const idle = service.getExportButtonAttributes(false);
    assert.equal(idle['aria-busy'], false);
    assert.equal(idle['aria-disabled'], false);
    assert.equal(idle['tabIndex'], 0);

    const busy = service.getExportButtonAttributes(true);
    assert.equal(busy['aria-busy'], true);
    assert.equal(busy['aria-disabled'], true);
    assert.equal(busy['tabIndex'], -1);
  });

  await t.test('generates clear download completion announcement', () => {
    const msg = service.getDownloadCompleteAnnouncement('standings.csv', 100);
    assert.equal(msg, 'CSV export complete. 100 rows downloaded as standings.csv.');
  });
});
