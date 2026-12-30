export class FixedHdrHistogram {
  public static readonly BOUNDS_US = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 50000, 250000];
  private readonly counts = new Array<number>(FixedHdrHistogram.BOUNDS_US.length + 1).fill(0);
  public total = 0;

  public recordUs(us: number): void {
    const v = Math.max(0, us);
    let idx = FixedHdrHistogram.BOUNDS_US.length;
    for (let i = 0; i < FixedHdrHistogram.BOUNDS_US.length; i++) {
      if (v <= FixedHdrHistogram.BOUNDS_US[i]) { idx = i; break; }
    }
    this.counts[idx] += 1;
    this.total += 1;
  }

  public quantileUpperUs(q: number): number {
    if (this.total === 0) return 0;
    const target = Math.max(1, Math.round(Math.max(0, Math.min(1, q)) * this.total));
    let acc = 0;
    for (let i = 0; i < this.counts.length; i++) {
      acc += this.counts[i];
      if (acc >= target) {
        return i < FixedHdrHistogram.BOUNDS_US.length
          ? FixedHdrHistogram.BOUNDS_US[i]
          : FixedHdrHistogram.BOUNDS_US[FixedHdrHistogram.BOUNDS_US.length - 1] * 2;
      }
    }
    return FixedHdrHistogram.BOUNDS_US[FixedHdrHistogram.BOUNDS_US.length - 1];
  }
}
