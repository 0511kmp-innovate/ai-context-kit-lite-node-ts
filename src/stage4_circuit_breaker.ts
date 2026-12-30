import { raiseDomainError } from './errors.ts';

export class CircuitBreaker {
  public state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  private failures = 0;
  private openedAtMs = 0;

  constructor(private readonly threshold = 3, private readonly cooldownMs = 5000) {}

  public allowRequest(nowMs: number): boolean {
    if (this.state === 'CLOSED') return true;
    if (this.state === 'OPEN') {
      if (nowMs - this.openedAtMs >= this.cooldownMs) {
        this.state = 'HALF_OPEN';
        return true;
      }
      raiseDomainError('ERR_CIRCUIT_BREAKER_OPEN', 'circuit breaker open');
    }
    return true;
  }

  public recordSuccess(): void {
    this.failures = 0;
    this.state = 'CLOSED';
  }

  public recordFailure(nowMs: number): void {
    this.failures += 1;
    if (this.state === 'HALF_OPEN' || this.failures >= Math.max(1, this.threshold)) {
      this.state = 'OPEN';
      this.openedAtMs = nowMs;
    }
  }
}
