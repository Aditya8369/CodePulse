import { test } from "node:test";
import assert from "node:assert/strict";
import { BreadcrumbChevronAlignService } from "./breadcrumb-chevron-align.service.ts";

test("BreadcrumbChevronAlignService [L1-UI-MICRO-049]", async (t) => {
  await t.test("aligns separator with baseline text", () => {
    const svc = new BreadcrumbChevronAlignService();
    const sep = svc.getSeparatorProps();
    assert.match(sep.className, /align-middle/);
    assert.equal(sep["aria-hidden"], true);
  });
});
