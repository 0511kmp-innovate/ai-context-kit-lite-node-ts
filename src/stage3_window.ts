import { OnlineWelford } from './math_primitives.ts';

export class SlidingWindowTracker {
  private samples: number[] = [];
  public ewma = 0;
  public readonly stats = new OnlineWelford();
  private readonly alpha: number;

  constructor(private readonly cap = 128, alpha = 0.2) {
    this.alpha = Math.max(0.01, Math.min(1, alpha));
  }

  public record(value: number): number {
    this.ewma = this.samples.length === 0 ? value : this.alpha * value + (1 - this.alpha) * this.ewma;
    if (this.samples.length >= Math.max(1, this.cap)) this.samples.shift();
    this.samples.push(value);
    this.stats.push(value);
    return this.ewma;
  }
}
