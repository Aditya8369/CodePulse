import { test } from "node:test";
import assert from "node:assert/strict";
import { ExternalLinkDarkService } from "./external-link-dark.service.ts";

test("ExternalLinkDarkService [L1-A11Y-SEMANTIC-029]", async (t) => {
  const service = new ExternalLinkDarkService();

  await t.test("provides dark-mode optimized screen-reader notice attributes", () => {
    const props = service.getExternalLinkDarkProps();
    assert.equal(props.target, "_blank");
    assert.equal(props.rel, "noopener noreferrer");
    assert.equal(props.noticeText, "(opens in a new window)");
  });
});
