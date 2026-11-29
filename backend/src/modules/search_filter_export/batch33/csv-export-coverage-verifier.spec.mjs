import test from 'node:test';
import assert from 'node:assert/strict';
import { CsvExportCoverageVerifierService } from './csv-export-coverage-verifier.service.ts';

test('CsvExportCoverageVerifierService [L2-SEARCH-FILTER-EXPORT-043]', async (t) => {
  const verifier = new CsvExportCoverageVerifierService();

  await t.test('verifies line counts and header offset', () => {
    const csv = 'Rank,User\n1,alice\n2,bob';
    assert.equal(verifier.verifyCsvRowCount(csv, 2), true);
    assert.equal(verifier.verifyCsvRowCount(csv, 3), false);
  });

  await t.test('verifies RFC 4180 quote wrapping for commas and quotes', () => {
    assert.equal(verifier.verifyRfc4180Escaping('hello, world', '"hello, world"'), true);
    assert.equal(verifier.verifyRfc4180Escaping('simple', 'simple'), true);
  });
});
