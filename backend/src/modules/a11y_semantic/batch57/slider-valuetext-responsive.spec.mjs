import { test } from "node:test";
import assert from "node:assert/strict";
import { SliderValuetextResponsiveService } from "./slider-valuetext-responsive.service.ts";

test("SliderValuetextResponsiveService [L1-A11Y-SEMANTIC-018]", async (t) => {
  const service = new SliderValuetextResponsiveService();

  await t.test("provides enlarged mobile touch target thumb size and aria-valuetext", () => {
    const res = service.getResponsiveSliderProps(250);
    assert.equal(res["aria-valuenow"], 250);
    assert.equal(res["aria-valuetext"], "$250 stake");
    assert.ok(res.thumbSizeClass.includes("h-6 w-6"));
  });
});
