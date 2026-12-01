import { test } from "node:test";
import assert from "node:assert/strict";
import { SkipLinkResponsiveService } from "./skip-link-responsive.service.ts";

test("SkipLinkResponsiveService [L1-A11Y-SEMANTIC-020]", async (t) => {
  const service = new SkipLinkResponsiveService();

  await t.test("provides responsive positioning and sizing for mobile viewports", () => {
    const props = service.getSkipLinkResponsiveProps();
    assert.equal(props.href, "#main-content");
    assert.equal(props.isResponsive, true);
    assert.ok(props.className.includes("sm:focus:top-4"));
    assert.ok(props.className.includes("focus:top-2"));
  });
});
