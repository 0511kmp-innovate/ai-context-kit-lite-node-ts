import { raiseDomainError } from './errors.ts';
import { DomainRecord } from './types_model.ts';

export class MemoryIntakeAdapter {
  private items: DomainRecord[] = [];
  constructor(private readonly maxQueue = 1024) {}
  public push(rec: DomainRecord): void {
    if (this.items.length >= this.maxQueue) raiseDomainError('ERR_BATCH_CAPACITY_EXCEEDED', 'intake queue full');
    this.items.push(rec);
  }
  public drain(limit = 64): DomainRecord[] {
    return this.items.splice(0, Math.max(1, limit));
  }
  public pending(): number {
    return this.items.length;
  }
}
