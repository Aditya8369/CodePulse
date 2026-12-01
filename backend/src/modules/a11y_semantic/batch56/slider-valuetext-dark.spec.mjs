import { test } from "node:test";
import assert from "node:assert/strict";
import { SliderValuetextDarkService } from "./slider-valuetext-dark.service.ts";

test("SliderValuetextDarkService [L1-A11Y-SEMANTIC-028]", async (t) => {
  const service = new SliderValuetextDarkService();

  await t.test("provides dark mode contrast badge and aria-valuetext", () => {
    const res = service.getSliderDarkProps(100);
    assert.equal(res["aria-valuenow"], 100);
    assert.equal(res["aria-valuetext"], "$100.00 wager");
    assert.ok(res.contrastBadge.includes("dark:"));
  });
});
