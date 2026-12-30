import { PARTITION_COUNT } from './config.ts';

export class FairPartitionScheduler {
  private readonly lanes: string[][];
  constructor(partitions = PARTITION_COUNT) {
    this.lanes = Array.from({ length: Math.max(1, partitions) }, () => []);
  }
  public enqueue(shard: number, itemId: string): void {
    this.lanes[Math.abs(shard) % this.lanes.length].push(itemId);
  }
  public drainRoundRobin(maxItems = 32): string[] {
    const out: string[] = [];
    while (out.length < maxItems) {
      let progressed = false;
      for (const lane of this.lanes) {
        if (lane.length > 0 && out.length < maxItems) {
          out.push(lane.shift()!);
          progressed = true;
        }
      }
      if (!progressed) break;
    }
    return out;
  }
}
