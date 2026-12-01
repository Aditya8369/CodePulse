import { test } from "node:test";
import assert from "node:assert/strict";
import { DockerEnvDarkService } from "./docker-env-dark.service.ts";

test("DockerEnvDarkService [L1-DOCS-SETUP-022]", async (t) => {
  const service = new DockerEnvDarkService();
  const sample = "| Variable | Description |\n|---|---|\n| DATABASE_URL | Postgres connection URI |\n| POSTGRES_USER | DB root username |";

  await t.test("verifies dark theme formatted environment table", () => {
    const res = service.verifyDockerEnvDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasTableMarkdown, true);
    assert.equal(res.hasDatabaseConfig, true);
  });
});
