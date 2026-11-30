import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GuidelinesDarkThemeService } from './guidelines-dark-theme.service.ts';

test('GuidelinesDarkThemeService [L1-DOCS-SETUP-027]', async (t) => {
  const service = new GuidelinesDarkThemeService();
  const sample = '### shadcn & TypeScript Guidelines\n```typescript\nexport interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {\n  variant?: "primary" | "secondary";\n}\n```';

  await t.test('verifies high contrast typescript code block guidelines', () => {
    const res = service.verifyGuidelinesDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasHighContrastCodeBlocks, true);
    assert.equal(res.hasShadcnConventions, true);
  });
});
