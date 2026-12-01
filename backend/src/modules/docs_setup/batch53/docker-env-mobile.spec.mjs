import { test } from "node:test";
import assert from "node:assert/strict";
import { DockerEnvMobileService } from "./docker-env-mobile.service.ts";

test("DockerEnvMobileService [L1-DOCS-SETUP-012]", async (t) => {
  const service = new DockerEnvMobileService();
  const sample = "### Container Environment Matrix\n- `DATABASE_URL`: Postgres URI\n- `REDIS_URL`: Redis URI\n- `NODE_ENV`: production";

  await t.test("verifies mobile-friendly list format for Docker environment variables", () => {
    const res = service.verifyDockerEnvMobile(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasMobileKeyValueFormat, true);
    assert.equal(res.hasContainerVars, true);
  });
});
