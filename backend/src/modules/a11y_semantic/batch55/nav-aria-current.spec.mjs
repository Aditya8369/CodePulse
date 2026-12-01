import { test } from "node:test";
import assert from "node:assert/strict";
import { NavAriaCurrentService } from "./nav-aria-current.service.ts";

test("NavAriaCurrentService [L1-A11Y-SEMANTIC-042]", async (t) => {
  const service = new NavAriaCurrentService();

  await t.test("assigns aria-current=page to the active route link", () => {
    const active = service.getNavLinkProps("/bounties", "/bounties");
    assert.equal(active["aria-current"], "page");
    assert.ok(active.className.includes("active"));
  });

  await t.test("omits aria-current on inactive links", () => {
    const inactive = service.getNavLinkProps("/leaderboard", "/bounties");
    assert.equal(inactive["aria-current"], undefined);
    assert.ok(inactive.className.includes("text-muted-foreground"));
  });
});
