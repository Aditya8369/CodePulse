import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LicenseHeaderVerifierService } from './license-header-verifier.service.ts';

test('LicenseHeaderVerifierService [L1-DOCS-SETUP-049]', async (t) => {
  const service = new LicenseHeaderVerifierService();
  const header = `/*
 * Copyright (c) 2026 CodePulse
 * SPDX-License-Identifier: MIT
 */`;

  await t.test('verifies MIT license header structure', () => {
    const res = service.verifyHeader(header);
    assert.equal(res.isValid, true);
  });
});
