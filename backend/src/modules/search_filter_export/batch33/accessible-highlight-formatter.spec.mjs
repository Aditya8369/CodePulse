import test from 'node:test';
import assert from 'node:assert/strict';
import { AccessibleHighlightFormatterService } from './accessible-highlight-formatter.service.ts';

test('AccessibleHighlightFormatterService [L2-SEARCH-FILTER-EXPORT-038]', async (t) => {
  const service = new AccessibleHighlightFormatterService();

  await t.test('wraps matching segments in semantic <mark> tag with aria-label', () => {
    const segments = [
      { text: 'Result for ', isMatch: false },
      { text: 'Docker', isMatch: true },
      { text: ' container', isMatch: false }
    ];
    const html = service.formatAccessibleHighlight(segments);
    assert.ok(html.includes('<mark class="highlight-match" aria-label="matching text">Docker</mark>'));
    assert.ok(html.startsWith('Result for <mark'));
  });

  await t.test('calculates WCAG contrast ratio verifying >= 4.5:1 requirement', () => {
    const ratio = service.calculateContrastRatio(1.0, 0.05); // white vs dark gray
    assert.ok(ratio >= 4.5);
  });
});
