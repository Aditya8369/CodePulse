import { test } from "node:test";
import assert from "node:assert/strict";
import { ExternalLinkNoticeService } from "./external-link-notice.service.ts";

test("ExternalLinkNoticeService [L1-A11Y-SEMANTIC-049]", async (t) => {
  const service = new ExternalLinkNoticeService();

  await t.test("appends screen-reader opens in new window notice", () => {
    const res = service.getExternalLinkAttributes("API Documentation");
    assert.equal(res.ariaLabel, "API Documentation (opens in a new window)");
    assert.equal(res.screenReaderText, "(opens in a new window)");
    assert.equal(res.rel, "noopener noreferrer");
    assert.equal(res.target, "_blank");
  });
});
