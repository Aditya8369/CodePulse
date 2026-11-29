import test from 'node:test';
import assert from 'node:assert/strict';
import { UrlParamsCoverageVerifier } from './url-params-coverage-verifier.service.ts';

test('UrlParamsCoverageVerifier [L2-SEARCH-FILTER-EXPORT-047]', async (t) => {
  const verifier = new UrlParamsCoverageVerifier();

  await t.test('verifies roundtrip URL state deserialization fidelity', () => {
    const serializer = (o) => '?' + new URLSearchParams(o).toString();
    const deserializer = (s) => Object.fromEntries(new URLSearchParams(s.replace(/^\?/, '')).entries());
    const valid = verifier.verifyRoundtripParams('?q=search&lang=ts', serializer, deserializer);
    assert.equal(valid, true);
  });
});
