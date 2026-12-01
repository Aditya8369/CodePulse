import { test } from "node:test";
import assert from "node:assert/strict";
import { DockerEnvCoreService } from "./docker-env-core.service.ts";

test("DockerEnvCoreService [L1-DOCS-SETUP-002]", async (t) => {
  const service = new DockerEnvCoreService();
  const sample = "### Backend Container Matrix\n- DATABASE_URL: Postgres connection string\n- PORT: Port to bind";

  await t.test("verifies Docker environment matrix documentation", () => {
    const res = service.verifyDockerEnvCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasDatabaseEnv, true);
    assert.equal(res.hasAppPortEnv, true);
  });
});
