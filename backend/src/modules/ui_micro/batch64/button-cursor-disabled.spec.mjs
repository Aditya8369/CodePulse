import { test } from "node:test";
import assert from "node:assert/strict";
import { ButtonCursorDisabledService } from "./button-cursor-disabled.service.ts";

test("ButtonCursorDisabledService [L1-UI-MICRO-050]", async (t) => {
  await t.test("enforces cursor-not-allowed on disabled buttons", () => {
    const svc = new ButtonCursorDisabledService();
    assert.match(svc.getDisabledClasses(true), /disabled:cursor-not-allowed/);
    assert.equal(svc.getDisabledClasses(false), "");
  });
});
