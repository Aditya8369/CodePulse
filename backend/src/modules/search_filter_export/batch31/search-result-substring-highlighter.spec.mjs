import test from 'node:test';
import assert from 'node:assert/strict';
import { SearchResultSubstringHighlighter } from './search-result-substring-highlighter.service.ts';

test('SearchResultSubstringHighlighter [L2-SEARCH-FILTER-EXPORT-058]', async (t) => {
  const highlighter = new SearchResultSubstringHighlighter();

  await t.test('segments matching substrings preserving original casing', () => {
    const text = 'CodePulse is high-speed Code intelligence';
    const segments = highlighter.highlight(text, 'code');
    assert.equal(segments.length, 4);
    assert.equal(segments[0].text, 'Code');
    assert.equal(segments[0].isMatch, true);
    assert.equal(segments[1].text, 'Pulse is high-speed ');
    assert.equal(segments[1].isMatch, false);
    assert.equal(segments[2].text, 'Code');
    assert.equal(segments[2].isMatch, true);
  });

  await t.test('safely escapes regex characters in query', () => {
    const text = 'Find (item) in [1, 2]';
    const segments = highlighter.highlight(text, '(item)');
    assert.equal(segments.some(s => s.isMatch && s.text === '(item)'), true);
  });

  await t.test('handles empty text and empty query safely', () => {
    assert.deepEqual(highlighter.highlight('', 'test'), []);
    assert.deepEqual(highlighter.highlight('test', ''), [
      { text: 'test', isMatch: false, start: 0, end: 4 }
    ]);
  });
});
