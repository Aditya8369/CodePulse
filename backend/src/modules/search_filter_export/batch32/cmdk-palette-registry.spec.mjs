import test from 'node:test';
import assert from 'node:assert/strict';
import { CmdkPaletteRegistry } from './cmdk-palette-registry.service.ts';

test('CmdkPaletteRegistry [L2-SEARCH-FILTER-EXPORT-055]', async (t) => {
  const registry = new CmdkPaletteRegistry();
  let routedTo = '';
  let themeSet = '';

  registry.registerDefaultCommands(
    r => { routedTo = r; },
    th => { themeSet = th; }
  );

  await t.test('searches commands by label and category', () => {
    const themeCmds = registry.searchCommands('theme');
    assert.equal(themeCmds.length, 2);
    const dashCmd = registry.searchCommands('Dashboard');
    assert.equal(dashCmd.length, 1);
    assert.equal(dashCmd[0].id, 'nav-dashboard');
  });

  await t.test('executes registered command handlers cleanly', () => {
    assert.equal(registry.execute('nav-dashboard'), true);
    assert.equal(routedTo, '/dashboard');
    assert.equal(registry.execute('theme-dark'), true);
    assert.equal(themeSet, 'dark');
    assert.equal(registry.execute('non-existent'), false);
  });
});
