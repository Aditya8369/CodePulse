import { test } from "node:test";
import assert from "node:assert/strict";
import { NavCurrentMobileService } from "./nav-current-mobile.service.ts";

test("NavCurrentMobileService [L1-A11Y-SEMANTIC-012]", async (t) => {
  await t.test("returns aria-current='page' when active", () => {
    const svc = new NavCurrentMobileService();
    const active = svc.getLinkProps("/bounties", "/bounties");
    assert.equal(active["aria-current"], "page");
    assert.match(active.className, /bg-accent/);
  });

  await t.test("omits aria-current when inactive", () => {
    const svc = new NavCurrentMobileService();
    const inactive = svc.getLinkProps("/leaderboard", "/bounties");
    assert.equal(inactive["aria-current"], undefined);
    assert.match(inactive.className, /text-muted-foreground/);
  });
});
