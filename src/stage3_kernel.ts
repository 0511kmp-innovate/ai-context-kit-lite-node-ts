import { EPSILON_FLOOR } from './config.ts';
import { raiseDomainError } from './errors.ts';
import { clampUnit, neumaierSum } from './math_primitives.ts';
import { DomainRecord } from './types_model.ts';

export function evaluateDomainKernel(record: DomainRecord): number {
  if (!record.active) raiseDomainError('ERR_POLICY_EXPLICIT_DENY', 'inactive record');
  if (!Number.isFinite(record.primary) || !Number.isFinite(record.secondary) || !Number.isFinite(record.ceiling)) {
    raiseDomainError('ERR_NON_FINITE_INPUT', 'non-finite domain parameter');
  }
  if (record.primary < 0 || record.secondary < 0) raiseDomainError('ERR_NEGATIVE_MAGNITUDE', 'negative magnitude');
  const denom = Math.max(record.ceiling, EPSILON_FLOOR);
  const arch = 'dev-productivity';
  if (arch === 'ai-metering') return Math.min(denom, record.primary * 0.0015 + record.secondary * 0.0045);
  if (arch === 'rag-vector') return clampUnit(record.primary / Math.max(record.primary + record.secondary, 1e-12));
  if (arch === 'billing-ledger') return Math.min(1, Math.abs(record.primary - record.secondary) / denom);
  if (arch === 'scientific-compute') {
    const s = neumaierSum([record.primary, record.secondary, -record.secondary * 0.125]);
    return clampUnit(s / denom);
  }
  return clampUnit((record.primary + record.secondary * 0.5) / denom);
}
