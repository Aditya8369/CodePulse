import { test } from "node:test";
import assert from "node:assert/strict";
import { SkipToContentService } from "./skip-to-content.service.ts";

test("SkipToContentService [L1-A11Y-SEMANTIC-010]", async (t) => {
  await t.test("provides skip to content accessibility link properties", () => {
    const svc = new SkipToContentService();
    const link = svc.getSkipLinkProps();
    assert.equal(link.href, "#main-content");
    assert.equal(link.text, "Skip to main content");
    assert.match(link.className, /sr-only/);
    assert.match(link.className, /focus:not-sr-only/);
  });
});
