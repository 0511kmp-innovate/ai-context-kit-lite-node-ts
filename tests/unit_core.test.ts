import test from 'node:test';
import assert from 'node:assert/strict';
import { PipelineOrchestrator, runFullPipeline } from '../src/stage3_orchestrator.ts';
import { decodeKvRecord, encodeKvRecord } from '../src/stage1_schema.ts';
import { DomainRecord } from '../src/types_model.ts';

test('deterministic pipeline & KV codec roundtrip', () => {
  const r1 = runFullPipeline(DomainRecord.sample(15));
  const r2 = runFullPipeline(DomainRecord.sample(15));
  assert.equal(r1.accepted, true);
  assert.equal(r1.primaryMetric, r2.primaryMetric);
  assert.equal(r1.replayDigest, r2.replayDigest);
  const dec = decodeKvRecord(encodeKvRecord(DomainRecord.sample(15)));
  assert.equal(dec.recordId, DomainRecord.sample(15).recordId);
  const orch = new PipelineOrchestrator();
  for (let i = 1; i <= 32; i++) {
    const rep = orch.execute(new DomainRecord({ recordId: `u-${i}`, primary: i * 15, secondary: i % 7, ceiling: 5000, timestampMs: 1750000000 + i }));
    assert.ok(Number.isFinite(rep.primaryMetric) && Number.isFinite(rep.novelMetric));
  }
});
