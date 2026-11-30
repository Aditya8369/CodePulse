import { test } from "node:test";
import assert from "node:assert/strict";
import { SkipLinkWcagService } from "./skip-link-wcag.service.ts";

test("SkipLinkWcagService [L1-A11Y-SEMANTIC-040]", async (t) => {
  const service = new SkipLinkWcagService();
  const sample = '<a href="#main-content" className="sr-only focus:not-sr-only focus:absolute">Skip to main content</a>';

  await t.test("validates WCAG 2.1 AA keyboard accessible skip link", () => {
    const res = service.validateSkipLink(sample);
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res.hasSkipToContent, true);
    assert.equal(res.hasKeyboardFocusStyles, true);
  });
});
