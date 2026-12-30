import { raiseDomainError } from './errors.ts';

export class TokenBucketLimiter {
  private tokens: number;
  private readonly ratePerMs: number;
  private lastMs: number;

  constructor(private readonly capacity: number, refillPerSec: number, startMs = 0) {
    if (capacity <= 0 || refillPerSec <= 0) raiseDomainError('ERR_NEGATIVE_MAGNITUDE', 'bucket params invalid');
    this.tokens = capacity;
    this.ratePerMs = refillPerSec / 1000;
    this.lastMs = startMs;
  }

  public consume(cost: number, nowMs: number): number {
    if (cost < 0 || nowMs < this.lastMs) raiseDomainError('ERR_NEGATIVE_MAGNITUDE', 'invalid clock or negative cost');
    this.tokens = Math.min(this.capacity, this.tokens + (nowMs - this.lastMs) * this.ratePerMs);
    this.lastMs = nowMs;
    if (this.tokens + 1e-12 < cost) raiseDomainError('ERR_TOKEN_BUCKET_EMPTY', 'bucket exhausted');
    this.tokens = Math.max(0, this.tokens - cost);
    return this.tokens;
  }
}
