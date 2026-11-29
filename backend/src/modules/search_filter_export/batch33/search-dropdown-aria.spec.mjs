import test from 'node:test';
import assert from 'node:assert/strict';
import { SearchDropdownAriaService } from './search-dropdown-aria.service.ts';

test('SearchDropdownAriaService [L2-SEARCH-FILTER-EXPORT-039]', async (t) => {
  const service = new SearchDropdownAriaService();

  await t.test('generates WCAG 2.1 AA combobox attributes', () => {
    const expanded = service.getComboboxAttributes(true, 'opt-2');
    assert.equal(expanded['aria-expanded'], true);
    assert.equal(expanded['aria-activedescendant'], 'opt-2');
    assert.equal(expanded['aria-haspopup'], 'listbox');

    const collapsed = service.getComboboxAttributes(false);
    assert.equal(collapsed['aria-expanded'], false);
    assert.equal(collapsed['aria-activedescendant'], undefined);
  });

  await t.test('generates accessible listbox option metadata', () => {
    const opt = service.getOptionAttributes('opt-1', 0, 5, true);
    assert.equal(opt['aria-posinset'], 1);
    assert.equal(opt['aria-setsize'], 5);
    assert.equal(opt['aria-selected'], true);
  });
});
