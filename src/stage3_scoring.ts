import { clampUnit, neumaierSum } from './math_primitives.ts';

export function aggregateWeightedScore(factors: Array<[number, number]>): number {
  const pos = factors.filter(([, w]) => w > 0);
  const denom = Math.max(1e-12, neumaierSum(pos.map(([, w]) => w)));
  return clampUnit(neumaierSum(pos.map(([f, w]) => f * w)) / denom);
}
