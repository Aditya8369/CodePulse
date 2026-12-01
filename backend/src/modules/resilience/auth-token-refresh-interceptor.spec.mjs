import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { AuthTokenRefreshInterceptorService } from './auth-token-refresh-interceptor.service.ts';

describe('AuthTokenRefreshInterceptorService [L2-ERROR-RETRY-OFFLINE-056]', () => {
  test('coordinates token refresh and retries queued requests', async () => {
    const interceptor = new AuthTokenRefreshInterceptorService();
    const retriedTokens = [];

    interceptor.enqueueRequest({
      id: 'req1',
      retry: async token => { retriedTokens.push(token); }
    });

    const res = await interceptor.handle401Error(async () => 'jwt_refreshed_999');
    assert.equal(res.refreshed, true);
    assert.equal(res.newToken, 'jwt_refreshed_999');
    assert.deepEqual(retriedTokens, ['jwt_refreshed_999']);
  });

  test('handles refresh failure gracefully clearing queue', async () => {
    const interceptor = new AuthTokenRefreshInterceptorService();
    interceptor.enqueueRequest({ id: 'r2', retry: async () => {} });

    const res = await interceptor.handle401Error(async () => {
      throw new Error('Refresh token revoked');
    });

    assert.equal(res.refreshed, false);
    assert.equal(interceptor.getQueueLength(), 0);
    assert.ok(res.error?.includes('Refresh token revoked'));
  });

  test('resolves concurrent queued 401 requests when refresh fails (Issue #7206)', async () => {
    const interceptor = new AuthTokenRefreshInterceptorService();

    let resolveRefresh;
    let rejectRefresh;
    const refreshPromise = new Promise((resolve, reject) => {
      resolveRefresh = resolve;
      rejectRefresh = reject;
    });

    // Request 1 starts the refresh process
    const req1Promise = interceptor.handle401Error(() => refreshPromise);

    // Concurrent Requests 2 & 3 call handle401Error while refresh is in progress
    const req2Promise = interceptor.handle401Error(() => Promise.resolve('ignored'));
    const req3Promise = interceptor.handle401Error(() => Promise.resolve('ignored'));

    assert.equal(interceptor.isRefreshInProgress(), true);
    assert.equal(interceptor.getQueueLength(), 2);

    // Fail the refresh
    rejectRefresh(new Error('Session revoked by administrator'));

    const [res1, res2, res3] = await Promise.all([req1Promise, req2Promise, req3Promise]);

    assert.equal(res1.refreshed, false);
    assert.ok(res1.error?.includes('Session revoked by administrator'));

    assert.equal(res2.refreshed, false);
    assert.ok(res2.error?.includes('Session revoked by administrator'));

    assert.equal(res3.refreshed, false);
    assert.ok(res3.error?.includes('Session revoked by administrator'));

    assert.equal(interceptor.isRefreshInProgress(), false);
    assert.equal(interceptor.getQueueLength(), 0);
  });

  test('resolves concurrent queued 401 requests when refresh returns null (Issue #7206)', async () => {
    const interceptor = new AuthTokenRefreshInterceptorService();

    let resolveRefresh;
    const refreshPromise = new Promise((resolve) => {
      resolveRefresh = resolve;
    });

    const req1Promise = interceptor.handle401Error(() => refreshPromise);
    const req2Promise = interceptor.handle401Error(() => Promise.resolve('ignored'));

    assert.equal(interceptor.isRefreshInProgress(), true);
    assert.equal(interceptor.getQueueLength(), 1);

    // Return null from refresh
    resolveRefresh(null);

    const [res1, res2] = await Promise.all([req1Promise, req2Promise]);

    assert.equal(res1.refreshed, false);
    assert.ok(res1.error?.includes('null or invalid token'));

    assert.equal(res2.refreshed, false);
    assert.ok(res2.error?.includes('null or invalid token'));

    assert.equal(interceptor.isRefreshInProgress(), false);
    assert.equal(interceptor.getQueueLength(), 0);
  });
});
