import { test } from "node:test";
import assert from "node:assert/strict";
import { NavCurrentService } from "./nav-current.service.ts";

test("NavCurrentService [L1-A11Y-SEMANTIC-002]", async (t) => {
  await t.test("renders navigation container and aria-current", () => {
    const svc = new NavCurrentService();
    const nav = svc.getNavContainerProps();
    assert.equal(nav.role, "navigation");
    assert.equal(nav["aria-label"], "Main Sidebar");
    assert.equal(svc.getLinkAria("/dashboard", "/dashboard")["aria-current"], "page");
    assert.equal(svc.getLinkAria("/settings", "/dashboard")["aria-current"], undefined);
  });
});
