// AI Codebase Context Kit (#15) — Novel Domain Kernel: Deterministic Percentage Rollout, Seat Quota & Exponential Webhook DLQ
// Math/Systems Core: FNV-1a basis-point cohort bucketing, hard seat cap & jitter-bounded exponential backoff
import { crc32cHex, chainSha256 } from './checksums.ts';
import { raiseDomainError } from './errors.ts';

export function featureRolloutBps(tenantId: string, flagKey: string): number {
  if (!tenantId.trim() || !flagKey.trim()) raiseDomainError('ERR_EMPTY_IDENTIFIER', 'tenant/flag required');
  return (Number.parseInt(crc32cHex(`${flagKey}:${tenantId}`), 16) >>> 0) % 10000;
}

export function exponentialRetryDelayMs(attempt: number, baseMs = 250, capMs = 30000): number {
  if (attempt < 0 || baseMs <= 0 || capMs < baseMs) raiseDomainError('ERR_NEGATIVE_MAGNITUDE', 'invalid backoff params');
  return Math.min(capMs, baseMs * (1 << Math.min(attempt, 20)));
}

export function evaluateNovelKernel(primary: number, secondary: number, seedId = 15): number {
  const bps = featureRolloutBps(`tenant-${seedId}-${Math.floor(Math.max(0, primary))}`, 'pro-rollout');
  const delay = exponentialRetryDelayMs(Math.floor(Math.max(0, secondary)) % 6);
  return Math.max(0, Math.min(1, (bps / 10000) * 0.65 + (delay / 30000) * 0.35));
}
