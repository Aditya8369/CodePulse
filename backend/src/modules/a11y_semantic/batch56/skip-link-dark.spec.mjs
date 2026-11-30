import { test } from "node:test";
import assert from "node:assert/strict";
import { SkipLinkDarkService } from "./skip-link-dark.service.ts";

test("SkipLinkDarkService [L1-A11Y-SEMANTIC-030]", async (t) => {
  const service = new SkipLinkDarkService();

  await t.test("provides dark theme high-contrast styling for skip link", () => {
    const props = service.getSkipLinkDarkProps();
    assert.equal(props.href, "#main-content");
    assert.ok(props.className.includes("dark:focus:bg-zinc-900"));
    assert.ok(props.className.includes("dark:focus:text-zinc-100"));
  });
});
