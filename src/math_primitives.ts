export function clampUnit(val: number): number {
  if (!Number.isFinite(val)) return 0;
  if (val < 0) return 0;
  if (val > 1) return 1;
  return val;
}

export function neumaierSum(values: number[]): number {
  let total = 0;
  let comp = 0;
  for (const x of values) {
    if (!Number.isFinite(x)) continue;
    const t = total + x;
    comp += Math.abs(total) >= Math.abs(x) ? (total - t) + x : (x - t) + total;
    total = t;
  }
  return total + comp;
}

export function stableSplitMix64(state: bigint): bigint {
  let z = (state + 0x9e3779b97f4a7c15n) & 0xffffffffffffffffn;
  z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & 0xffffffffffffffffn;
  z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & 0xffffffffffffffffn;
  return (z ^ (z >> 31n)) & 0xffffffffffffffffn;
}

export function jumpConsistentHash(key: bigint, numBuckets: number): number {
  const buckets = Math.max(1, Math.trunc(numBuckets));
  let b = -1;
  let j = 0;
  let k = BigInt.asUintN(64, key);
  while (j < buckets) {
    b = j;
    k = BigInt.asUintN(64, k * 2862933555777941757n + 1n);
    const denom = Number((k >> 33n) + 1n);
    j = Math.trunc((b + 1) * (2147483648 / denom));
  }
  return b;
}

export class OnlineWelford {
  public count = 0;
  public mean = 0;
  private m2 = 0;

  public push(x: number): void {
    if (!Number.isFinite(x)) return;
    this.count += 1;
    const d1 = x - this.mean;
    this.mean += d1 / this.count;
    this.m2 += d1 * (x - this.mean);
  }

  public variance(): number {
    return this.count > 1 ? this.m2 / (this.count - 1) : 0;
  }
}
