import { test } from "node:test";
import assert from "node:assert/strict";
import { ExternalLinkSrService } from "./external-link-sr.service.ts";

test("ExternalLinkSrService [L1-A11Y-SEMANTIC-009]", async (t) => {
  await t.test("provides screen reader opens in new tab notice", () => {
    const svc = new ExternalLinkSrService();
    const props = svc.getExternalLinkProps();
    assert.equal(props.target, "_blank");
    assert.equal(props.rel, "noopener noreferrer");
    assert.equal(props.screenReaderNotice, "(opens in new tab)");
  });
});
