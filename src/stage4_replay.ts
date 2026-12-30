import { chainSha256 } from './checksums.ts';

export function computeReplayDigest(recordId: string, primaryMetric: number, novelMetric: number): string {
  return chainSha256('replay-v1', `${recordId}|${primaryMetric.toFixed(8)}|${novelMetric.toFixed(8)}`);
}
