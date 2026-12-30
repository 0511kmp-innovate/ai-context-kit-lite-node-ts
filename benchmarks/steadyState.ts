import { performance } from 'node:perf_hooks';
import { evaluateDomainKernel } from '../src/stage3_kernel.ts';
import { evaluateNovelKernel } from '../src/stage3_novel_engine.ts';
import { DomainRecord } from '../src/types_model.ts';

const rec = DomainRecord.sample();
const t0 = performance.now();
let acc = 0;
for (let i = 0; i < 10000; i++) acc += evaluateDomainKernel(rec) + evaluateNovelKernel(rec.primary, rec.secondary);
const ms = Math.max(0.001, performance.now() - t0);
console.log(JSON.stringify({ iters: 10000, elapsedMs: Number(ms.toFixed(2)), acc: Number(acc.toFixed(4)) }));
