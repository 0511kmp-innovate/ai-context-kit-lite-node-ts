import { crc32cHex } from './checksums.ts';
import { raiseDomainError } from './errors.ts';

export class SlidingIdempotencyFilter {
  private current = new Map<string, string>();
  private previous = new Map<string, string>();
  public duplicatesSuppressed = 0;

  constructor(private readonly cap = 512) {}

  public acceptOrReject(key: string, payloadRepr: string): boolean {
    if (!key.trim()) raiseDomainError('ERR_EMPTY_IDENTIFIER', 'idempotency key required');
    const digest = crc32cHex(payloadRepr);
    const seen = this.current.get(key) ?? this.previous.get(key);
    if (seen !== undefined) {
      if (seen !== digest) raiseDomainError('ERR_IDEMPOTENCY_CONFLICT', `divergent payload for key=${key}`);
      this.duplicatesSuppressed += 1;
      return false;
    }
    if (this.current.size >= Math.max(2, this.cap)) {
      this.previous = this.current;
      this.current = new Map();
    }
    this.current.set(key, digest);
    return true;
  }
}
