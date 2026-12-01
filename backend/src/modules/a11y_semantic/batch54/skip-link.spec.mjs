import { test } from "node:test";
import assert from "node:assert/strict";
import { SkipLinkService } from "./skip-link.service.ts";

test("SkipLinkService [L1-A11Y-SEMANTIC-050]", async (t) => {
  const service = new SkipLinkService();

  await t.test("provides accessible skip to main content attributes", () => {
    const props = service.getSkipLinkProps();
    assert.equal(props.href, "#main-content");
    assert.equal(props.label, "Skip to main content");
    assert.ok(props.className.includes("sr-only"));
    assert.ok(props.className.includes("focus:not-sr-only"));
  });

  await t.test("supports custom target element ID", () => {
    const props = service.getSkipLinkProps("content-area");
    assert.equal(props.href, "#content-area");
  });
});
