export interface QuarantinedEvent {
  recordId: string;
  errorKey: string;
  attempts: number;
  nextRetryMs: number;
}

export class QuarantineStore {
  private items: QuarantinedEvent[] = [];
  constructor(private readonly cap = 256) {}

  public push(recordId: string, errorKey: string, nowMs: number, attempts = 1): QuarantinedEvent {
    const delay = Math.min(30000, 250 * (1 << Math.min(attempts, 10)));
    const ev: QuarantinedEvent = { recordId, errorKey, attempts, nextRetryMs: nowMs + delay };
    if (this.items.length >= Math.max(1, this.cap)) this.items.shift();
    this.items.push(ev);
    return ev;
  }

  public drainEligible(nowMs: number): QuarantinedEvent[] {
    const eligible: QuarantinedEvent[] = [];
    const keep: QuarantinedEvent[] = [];
    for (const ev of this.items) {
      if (ev.nextRetryMs <= nowMs) eligible.push(ev);
      else keep.push(ev);
    }
    this.items = keep;
    return eligible;
  }

  public size(): number {
    return this.items.length;
  }
}
