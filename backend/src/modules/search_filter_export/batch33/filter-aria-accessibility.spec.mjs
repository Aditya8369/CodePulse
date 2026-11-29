import test from 'node:test';
import assert from 'node:assert/strict';
import { FilterAriaAccessibilityService } from './filter-aria-accessibility.service.ts';

test('FilterAriaAccessibilityService [L2-SEARCH-FILTER-EXPORT-040]', async (t) => {
  const a11y = new FilterAriaAccessibilityService();

  await t.test('provides WCAG 2.1 AA accessible ARIA attributes', () => {
    const active = a11y.getClearButtonAriaAttributes(3);
    assert.equal(active['aria-disabled'], false);
    assert.equal(active['tabIndex'], 0);
    assert.equal(active['aria-label'], 'Clear all 3 active filters');

    const empty = a11y.getClearButtonAriaAttributes(0);
    assert.equal(empty['aria-disabled'], true);
    assert.equal(empty['tabIndex'], -1);
  });

  await t.test('generates polite screen reader status announcements', () => {
    assert.equal(a11y.getFilterStatusAnnouncement(0), 'All filters have been reset. Showing all items.');
    assert.equal(a11y.getFilterStatusAnnouncement(2), '2 filters applied.');
  });
});
