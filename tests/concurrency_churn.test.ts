import test from 'node:test';
import assert from 'node:assert/strict';
import { DomainError } from '../src/errors.ts';
import { CircuitBreaker } from '../src/stage4_circuit_breaker.ts';
import { BoundedLruCache } from '../src/stage4_lru_cache.ts';
import { FixedHdrHistogram } from '../src/stage4_telemetry.ts';
import { TokenBucketLimiter } from '../src/stage4_token_bucket.ts';

test('verifies LRU eviction, token refill, circuit recovery & histogram quantiles', () => {
  const lru = new BoundedLruCache<number>(2);
  lru.put('a', 1); lru.put('b', 2);
  assert.equal(lru.get('a'), 1);
  lru.put('c', 3);
  assert.equal(lru.get('b'), undefined);
  assert.equal(lru.evictions, 1);

  const tb = new TokenBucketLimiter(2, 1, 0);
  tb.consume(2, 0);
  assert.throws(() => tb.consume(1, 100), DomainError);
  assert.ok(tb.consume(1, 1500) >= 0);

  const cb = new CircuitBreaker(2, 1000);
  cb.recordFailure(100); cb.recordFailure(200);
  assert.throws(() => cb.allowRequest(500), DomainError);
  assert.equal(cb.allowRequest(1300), true);

  const h = new FixedHdrHistogram();
  [5, 20, 90, 400].forEach((u) => h.recordUs(u));
  assert.ok(h.quantileUpperUs(0.95) >= 90);
});
