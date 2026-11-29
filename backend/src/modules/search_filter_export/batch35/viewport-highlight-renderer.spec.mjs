import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportHighlightRendererService } from './viewport-highlight-renderer.service.ts';

test('ViewportHighlightRendererService [L2-SEARCH-FILTER-EXPORT-018]', async (t) => {
  const service = new ViewportHighlightRendererService();

  await t.test('adjusts font sizing and truncates long strings on mobile', () => {
    const styles = service.getResponsiveHighlightStyles(375);
    assert.equal(styles.fontSize, '0.875rem');
    assert.equal(styles.wordBreak, 'break-word');

    const truncated = service.truncateWithHighlight('This is a very long text that needs truncation', 20);
    assert.equal(truncated, 'This is a very long ...');
  });
});
