import { test } from "node:test";
import assert from "node:assert/strict";
import { SliderValuetextService } from "./slider-valuetext.service.ts";

test("SliderValuetextService [L1-A11Y-SEMANTIC-048]", async (t) => {
  const service = new SliderValuetextService();

  await t.test("formats informative aria-valuetext for wager sliders", () => {
    const res = service.getWagerSliderProps(75);
    assert.equal(res["aria-valuenow"], 75);
    assert.equal(res["aria-valuetext"], "$75.00 wager (Medium Stake)");
  });

  await t.test("clamps values to min and max boundaries", () => {
    const low = service.getWagerSliderProps(1, 10, 100);
    assert.equal(low["aria-valuenow"], 10);
    const high = service.getWagerSliderProps(500, 10, 100);
    assert.equal(high["aria-valuenow"], 100);
  });
});
