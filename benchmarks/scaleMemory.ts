import { HashChainedJournal } from '../src/stage3_journal.ts';
import { BoundedLruCache } from '../src/stage4_lru_cache.ts';

const j = new HashChainedJournal(256);
const c = new BoundedLruCache<number>(256);
for (let i = 0; i < 5000; i++) {
  j.append(`rec-${i}`);
  c.put(`k-${i}`, i);
}
if (j.getBlocks().length !== 256 || c.size() !== 256) throw new Error('memory bound violated');
console.log('memory_bound_ok blocks=256 lru=256');
