import { test } from "node:test";
import assert from "node:assert/strict";
import { ExternalLinkResponsiveService } from "./external-link-responsive.service.ts";

test("ExternalLinkResponsiveService [L1-A11Y-SEMANTIC-019]", async (t) => {
  const service = new ExternalLinkResponsiveService();

  await t.test("provides responsive external link icon scaling and aria-label", () => {
    const props = service.getResponsiveLinkProps("Documentation");
    assert.equal(props.target, "_blank");
    assert.equal(props.ariaLabel, "Documentation (opens in a new tab)");
    assert.ok(props.iconClass.includes("sm:h-4"));
  });
});
