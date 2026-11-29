import test from 'node:test';
import assert from 'node:assert/strict';
import { SubstringHighlightService } from './substring-highlight.service.ts';

test('SubstringHighlightService [L2-SEARCH-FILTER-EXPORT-008]', async (t) => {
  const service = new SubstringHighlightService();

  await t.test('tokenizes search substring matches cleanly', () => {
    const tokens = service.buildHighlightTokens('Next.js with React and Next.js', 'Next.js');
    assert.equal(tokens.length, 3);
    assert.equal(tokens[0].isMatch, true);
    assert.equal(tokens[1].isMatch, false);
    assert.equal(tokens[2].isMatch, true);
  });

  await t.test('handles empty search query gracefully', () => {
    const empty = service.buildHighlightTokens('Plain text', '');
    assert.deepEqual(empty, [{ text: 'Plain text', isMatch: false }]);
  });
});
