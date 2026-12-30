import { raiseDomainError } from './errors.ts';
import { DomainRecord } from './types_model.ts';

export class MonotonicContractValidator {
  private lastTs = 0;
  constructor(private readonly maxSkewMs = 60000) {}

  public validate(rec: DomainRecord): void {
    if (!rec.active) raiseDomainError('ERR_POLICY_EXPLICIT_DENY', 'inactive record');
    if (!Number.isFinite(rec.primary) || !Number.isFinite(rec.secondary) || !Number.isFinite(rec.ceiling)) {
      raiseDomainError('ERR_NON_FINITE_INPUT', 'non-finite field');
    }
    if (rec.primary < 0 || rec.secondary < 0 || rec.ceiling <= 0) {
      raiseDomainError('ERR_NEGATIVE_MAGNITUDE', 'out-of-range domain parameters');
    }
    if (rec.timestampMs + this.maxSkewMs < this.lastTs) {
      raiseDomainError('ERR_WATERMARK_REGRESSION', 'timestamp regressed beyond skew allowance');
    }
    if (rec.timestampMs > this.lastTs) this.lastTs = rec.timestampMs;
  }
}
