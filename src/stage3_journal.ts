import { chainSha256 } from './checksums.ts';
import { raiseDomainError } from './errors.ts';

export interface JournalBlock {
  seq: number;
  payload: string;
  prevHash: string;
  blockHash: string;
}

export class HashChainedJournal {
  private blocks: JournalBlock[] = [];
  constructor(private readonly maxBlocks = 4096) {}

  public append(payload: string): JournalBlock {
    const prevHash = this.blocks.length > 0 ? this.blocks[this.blocks.length - 1].blockHash : '0'.repeat(64);
    const seq = this.blocks.length > 0 ? this.blocks[this.blocks.length - 1].seq + 1 : 1;
    const blockHash = chainSha256(prevHash, `${seq}:${payload}`);
    const blk: JournalBlock = { seq, payload, prevHash, blockHash };
    if (this.blocks.length >= Math.max(1, this.maxBlocks)) this.blocks.shift();
    this.blocks.push(blk);
    return blk;
  }

  public verifyIntegrity(): boolean {
    for (let i = 0; i < this.blocks.length; i++) {
      const blk = this.blocks[i];
      const expectedPrev = i > 0 ? this.blocks[i - 1].blockHash : '0'.repeat(64);
      if (blk.prevHash !== expectedPrev) raiseDomainError('ERR_CHECKPOINT_HASH_MISMATCH', `prev mismatch seq=${blk.seq}`);
      if (blk.blockHash !== chainSha256(blk.prevHash, `${blk.seq}:${blk.payload}`)) {
        raiseDomainError('ERR_CHECKPOINT_HASH_MISMATCH', `digest mismatch seq=${blk.seq}`);
      }
    }
    return true;
  }

  public getBlocks(): JournalBlock[] {
    return this.blocks;
  }
}
