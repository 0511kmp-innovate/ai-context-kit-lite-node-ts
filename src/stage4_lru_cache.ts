export class BoundedLruCache<V> {
  private readonly map = new Map<string, V>();
  public hits = 0;
  public misses = 0;
  public evictions = 0;
  private readonly cap: number;

  constructor(capacity = 128) {
    this.cap = Math.max(1, capacity);
  }

  public get(key: string): V | undefined {
    const val = this.map.get(key);
    if (val === undefined) {
      this.misses += 1;
      return undefined;
    }
    this.map.delete(key);
    this.map.set(key, val);
    this.hits += 1;
    return val;
  }

  public put(key: string, value: V): void {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.cap) {
      const oldest = this.map.keys().next().value;
      if (oldest !== undefined) {
        this.map.delete(oldest);
        this.evictions += 1;
      }
    }
    this.map.set(key, value);
  }

  public size(): number {
    return this.map.size;
  }
}
