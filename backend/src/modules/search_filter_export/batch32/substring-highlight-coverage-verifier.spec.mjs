import test from 'node:test';
import assert from 'node:assert/strict';
import { SubstringHighlightCoverageVerifier } from './substring-highlight-coverage-verifier.service.ts';

test('SubstringHighlightCoverageVerifier [L2-SEARCH-FILTER-EXPORT-048]', async (t) => {
  const verifier = new SubstringHighlightCoverageVerifier();

  await t.test('validates lossless segment reconstruction', () => {
    const text = 'Hello world, hello CodePulse';
    const segments = [
      { text: 'Hello', isMatch: true },
      { text: ' world, ', isMatch: false },
      { text: 'hello', isMatch: true },
      { text: ' CodePulse', isMatch: false }
    ];
    assert.equal(verifier.verifySegmentsReconstruction(text, segments), true);
    assert.equal(verifier.verifySegmentsReconstruction(text, [{ text: 'Corrupt', isMatch: false }]), false);
  });
});
