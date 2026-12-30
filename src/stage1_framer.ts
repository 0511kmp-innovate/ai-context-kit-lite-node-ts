import { raiseDomainError } from './errors.ts';

export interface FrameBatch { seq: number; totalBytes: number; items: string[] }

export class BackpressureFramer {
  private buf: string[] = [];
  private curBytes = 0;
  private seq = 0;
  constructor(private readonly maxBytes = 8192, private readonly maxItems = 64) {
    if (maxBytes <= 0 || maxItems <= 0) raiseDomainError('ERR_NEGATIVE_MAGNITUDE', 'framer bounds invalid');
  }
  public push(payload: string): FrameBatch | null {
    const sz = Buffer.byteLength(payload, 'utf8');
    if (sz > this.maxBytes) raiseDomainError('ERR_BATCH_CAPACITY_EXCEEDED', 'item exceeds maxBytes');
    let flushed: FrameBatch | null = null;
    if (this.buf.length > 0 && (this.curBytes + sz > this.maxBytes || this.buf.length >= this.maxItems)) {
      flushed = this.flush();
    }
    this.buf.push(payload);
    this.curBytes += sz;
    return flushed;
  }
  public flush(): FrameBatch | null {
    if (!this.buf.length) return null;
    this.seq += 1;
    const batch: FrameBatch = { seq: this.seq, totalBytes: this.curBytes, items: [...this.buf] };
    this.buf = [];
    this.curBytes = 0;
    return batch;
  }
}
