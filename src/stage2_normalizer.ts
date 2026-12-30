import { EPSILON_FLOOR } from './config.ts';
import { raiseDomainError } from './errors.ts';
import { clampUnit } from './math_primitives.ts';

export function minMaxNormalize(value: number, low: number, high: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(low) || !Number.isFinite(high)) {
    raiseDomainError('ERR_NON_FINITE_INPUT', 'non-finite normalizer value');
  }
  return clampUnit((value - low) / Math.max(EPSILON_FLOOR, high - low));
}

export function toBasisPoints(unitFraction: number): number {
  return Math.round(clampUnit(unitFraction) * 10000);
}
