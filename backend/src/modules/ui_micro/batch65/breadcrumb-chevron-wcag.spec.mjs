import { test } from "node:test";
import assert from "node:assert/strict";
import { BreadcrumbChevronWcagService } from "./breadcrumb-chevron-wcag.service.ts";

test("BreadcrumbChevronWcagService [L1-UI-MICRO-039]", async (t) => {
  await t.test("asserts presentation role and baseline alignment", () => {
    const svc = new BreadcrumbChevronWcagService();
    const sep = svc.getWcagSeparator();
    assert.equal(sep.role, "presentation");
    assert.equal(sep["aria-hidden"], true);
    assert.match(sep.className, /align-baseline/);
  });
});
