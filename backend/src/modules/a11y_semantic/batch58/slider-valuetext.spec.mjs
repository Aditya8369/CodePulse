import { test } from "node:test";
import assert from "node:assert/strict";
import { SliderValuetextService } from "./slider-valuetext.service.ts";

test("SliderValuetextService [L1-A11Y-SEMANTIC-008]", async (t) => {
  await t.test("formats aria-valuetext with unit string", () => {
    const svc = new SliderValuetextService();
    const aria = svc.getSliderAriaProps(2500, 100, 10000, "XP");
    assert.equal(aria.role, "slider");
    assert.equal(aria["aria-valuemin"], 100);
    assert.equal(aria["aria-valuemax"], 10000);
    assert.equal(aria["aria-valuenow"], 2500);
    assert.equal(aria["aria-valuetext"], "2,500 XP");
  });
});
