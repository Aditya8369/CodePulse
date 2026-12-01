import { test } from "node:test";
import assert from "node:assert/strict";
import { SliderValuetextWcagService } from "./slider-valuetext-wcag.service.ts";

test("SliderValuetextWcagService [L1-A11Y-SEMANTIC-038]", async (t) => {
  const service = new SliderValuetextWcagService();
  const props = {
    "aria-valuemin": 10,
    "aria-valuemax": 100,
    "aria-valuenow": 50,
    "aria-valuetext": "$50.00 wager (Medium Stake)"
  };

  await t.test("validates WCAG 2.1 AA range and valuetext attributes", () => {
    const res = service.validateSliderAria(props);
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res.hasAriaValueText, true);
    assert.equal(res.hasAriaRangeValues, true);
  });
});
