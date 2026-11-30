import { test } from "node:test";
import assert from "node:assert/strict";
import { ExternalLinkWcagService } from "./external-link-wcag.service.ts";

test("ExternalLinkWcagService [L1-A11Y-SEMANTIC-039]", async (t) => {
  const service = new ExternalLinkWcagService();
  const sample = '<a href="https://docs.codepulse.dev" target="_blank" rel="noopener noreferrer">Docs <span className="sr-only">(opens in a new window)</span></a>';

  await t.test("asserts WCAG 2.1 AA screen reader notice and security attributes", () => {
    const res = service.validateExternalLink(sample);
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res.hasScreenReaderNotice, true);
    assert.equal(res.hasRelNoopener, true);
  });
});
