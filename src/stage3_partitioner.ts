import { crc32cU32 } from './checksums.ts';
import { PARTITION_COUNT } from './config.ts';
import { jumpConsistentHash } from './math_primitives.ts';

export function assignShard(key: string, partitions = PARTITION_COUNT): number {
  return jumpConsistentHash(BigInt(crc32cU32(Buffer.from(key, 'utf8'))), Math.max(1, partitions));
}
