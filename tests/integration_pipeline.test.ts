import test from 'node:test';
import assert from 'node:assert/strict';
import { QuarantineStore } from '../src/stage2_quarantine.ts';
import { runFullPipeline } from '../src/stage3_orchestrator.ts';

test('executes all declared stages & DLQ eligibility window', () => {
  const rep = runFullPipeline();
  assert.equal(rep.stagesExecuted.length, 5);
  assert.equal(rep.journalDigest.length, 64);
  const dlq = new QuarantineStore(8);
  dlq.push('bad-1', 'ERR_NON_FINITE_INPUT', 1000, 1);
  assert.equal(dlq.drainEligible(1000).length, 0);
  assert.equal(dlq.drainEligible(2000).length, 1);
});
