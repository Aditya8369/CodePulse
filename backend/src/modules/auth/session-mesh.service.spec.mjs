import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

class FastBloomFilter {
  constructor(size = 131072, hashCount = 4) {
    this.size = size;
    this.hashCount = hashCount;
    this.bitSet = new Uint8Array(Math.ceil(size / 8));
  }

  add(key) {
    const hashes = this.getHashes(key);
    for (const h of hashes) {
      const bitIndex = h % this.size;
      const byteIndex = Math.floor(bitIndex / 8);
      const bitPos = bitIndex % 8;
      this.bitSet[byteIndex] |= 1 << bitPos;
    }
  }

  has(key) {
    const hashes = this.getHashes(key);
    for (const h of hashes) {
      const bitIndex = h % this.size;
      const byteIndex = Math.floor(bitIndex / 8);
      const bitPos = bitIndex % 8;
      if ((this.bitSet[byteIndex] & (1 << bitPos)) === 0) {
        return false;
      }
    }
    return true;
  }

  getHashes(key) {
    const h1 = this.fnv1a(key);
    const h2 = this.fnv1a(key + '_alt');
    const hashes = [];
    for (let i = 0; i < this.hashCount; i++) {
      hashes.push(Math.abs((h1 + i * h2) >>> 0));
    }
    return hashes;
  }

  fnv1a(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }
}

class SessionMeshService {
  constructor() {
    this.bloomFilter = new FastBloomFilter();
    this.revokedSessions = new Set();
    this.revokedUsers = new Map();
  }

  isSessionRevoked(sessionId, userId, tokenIssuedAtMs) {
    if (!sessionId && !userId) return false;

    const userBloomHit = userId ? this.bloomFilter.has(`user:${userId}`) : false;
    const sessionBloomHit = sessionId ? this.bloomFilter.has(`sess:${sessionId}`) : false;

    if (!userBloomHit && !sessionBloomHit) {
      return false;
    }

    if (sessionId && this.revokedSessions.has(sessionId)) {
      return true;
    }

    if (userId) {
      const userRevokeTime = this.revokedUsers.get(userId);
      if (userRevokeTime) {
        if (!tokenIssuedAtMs) {
          return true;
        }
        const normalizedIssuedAtMs =
          tokenIssuedAtMs < 1e11 ? tokenIssuedAtMs * 1000 : tokenIssuedAtMs;
        if (normalizedIssuedAtMs <= userRevokeTime) {
          return true;
        }
      }
    }

    return false;
  }

  revokeAllUserSessions(userId) {
    const revokedAt = Date.now();
    this.bloomFilter.add(`user:${userId}`);
    this.revokedUsers.set(userId, revokedAt);
  }

  revokeSession(sessionId) {
    this.bloomFilter.add(`sess:${sessionId}`);
    this.revokedSessions.add(sessionId);
  }
}

describe('SessionMeshService Timestamp Normalization (Issue #7204)', () => {
  it('correctly distinguishes tokens issued before vs after user session revocation using standard RFC 7519 seconds iat', () => {
    const mesh = new SessionMeshService();
    const userId = 'usr_test_auth_loop';

    // Baseline: non-revoked user
    const sampleIatSec = Math.floor(Date.now() / 1000);
    assert.equal(mesh.isSessionRevoked('sess_1', userId, sampleIatSec), false);

    // Global session revocation triggered (e.g. password reset)
    mesh.revokeAllUserSessions(userId);

    // Token issued 10 seconds before revocation (in seconds)
    const oldIatSec = sampleIatSec - 10;
    assert.equal(mesh.isSessionRevoked('sess_old', userId, oldIatSec), true);

    // Token issued 2 seconds after revocation (in seconds)
    const newIatSec = sampleIatSec + 2;
    assert.equal(mesh.isSessionRevoked('sess_new', userId, newIatSec), false);

    // Token with millisecond precision issued after revocation
    const newIatMs = (sampleIatSec + 2) * 1000;
    assert.equal(mesh.isSessionRevoked('sess_new_ms', userId, newIatMs), false);
  });
});
