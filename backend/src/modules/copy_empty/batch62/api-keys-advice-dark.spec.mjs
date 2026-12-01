import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiKeysAdviceDarkService } from "./api-keys-advice-dark.service.ts";

test("ApiKeysAdviceDarkService [L1-COPY-EMPTY-026]", async (t) => {
  await t.test("provides dark mode advice styling when keysCount is 0", () => {
    const svc = new ApiKeysAdviceDarkService();
    const advice = svc.getDarkAdvice(0);
    assert.ok(advice);
    assert.match(advice.className, /border-zinc-800/);
    assert.match(advice.buttonClass, /bg-zinc-100/);
  });
});
