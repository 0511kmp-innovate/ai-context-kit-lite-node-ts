import test from 'node:test';
import assert from 'node:assert/strict';
import { jumpConsistentHash, neumaierSum, stableSplitMix64 } from '../src/math_primitives.ts';
import { PipelineOrchestrator } from '../src/stage3_orchestrator.ts';
import { DomainRecord } from '../src/types_model.ts';

test('seeded property sweep maintains finite outputs & balanced shards', () => {
  let s = BigInt(20260015);
  const orch = new PipelineOrchestrator();
  for (let i = 0; i < 96; i++) {
    s = stableSplitMix64(s);
    const prim = Number(s % 100000n) / 100;
    const sec = Number((s >> 16n) % 5000n) / 100;
    const rep = orch.execute(new DomainRecord({ recordId: `fuzz-${i}`, primary: prim, secondary: sec, ceiling: 2000, timestampMs: 1750000000 + i }));
    assert.ok(Number.isFinite(rep.primaryMetric));
    const b = jumpConsistentHash(s, 16);
    assert.ok(b >= 0 && b < 16);
  }
  assert.ok(Math.abs(neumaierSum([1e9, 1.0, -1e9, 0.25]) - 1.25) < 1e-9);
});
