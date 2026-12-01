import { test } from "node:test";
import assert from "node:assert/strict";
import { NavCurrentDarkService } from "./nav-current-dark.service.ts";

test("NavCurrentDarkService [L1-A11Y-SEMANTIC-022]", async (t) => {
  const service = new NavCurrentDarkService();

  await t.test("provides active dark navigation classes and aria-current", () => {
    const active = service.getNavDarkProps("/dashboard", true);
    assert.equal(active["aria-current"], "page");
    assert.ok(active.className.includes("dark:bg-zinc-800"));
  });

  await t.test("provides inactive dark navigation classes without aria-current", () => {
    const inactive = service.getNavDarkProps("/settings", false);
    assert.equal(inactive["aria-current"], undefined);
    assert.ok(inactive.className.includes("dark:text-zinc-400"));
  });
});
