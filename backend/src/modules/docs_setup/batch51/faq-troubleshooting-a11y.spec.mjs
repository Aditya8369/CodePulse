import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FaqTroubleshootingA11yService } from './faq-troubleshooting-a11y.service.ts';

test('FaqTroubleshootingA11yService [L1-DOCS-SETUP-035]', async (t) => {
  const service = new FaqTroubleshootingA11yService();
  const sample = `## Troubleshooting
### WebSockets FAQ
When observing EADDRINUSE error, override with WS_PORT=4001 or kill colliding process.`;

  await t.test('verifies semantic structure and port conflict instructions', () => {
    const res = service.verifyFaqA11y(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasSemanticHeadings, true);
    assert.equal(res.hasTroubleshootingContent, true);
  });
});
