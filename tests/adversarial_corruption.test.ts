import test from 'node:test';
import assert from 'node:assert/strict';
import { DomainError } from '../src/errors.ts';
import { SlidingIdempotencyFilter } from '../src/stage1_dedup.ts';
import { verifyAcyclicKahn } from '../src/stage2_dag.ts';
import { DenyOverridesPolicyEngine } from '../src/stage2_policy.ts';
import { HashChainedJournal } from '../src/stage3_journal.ts';
import { PipelineStateMachine } from '../src/stage3_state_machine.ts';
import { redactSensitive } from '../src/stage4_exporter.ts';

test('rejects DAG cycles, journal tamper, explicit deny, DFA jumps & scrubs secrets', () => {
  assert.throws(() => verifyAcyclicKahn([['a', 'b'], ['b', 'c'], ['c', 'a']]), DomainError);
  const j = new HashChainedJournal();
  j.append('ev-1');
  j.append('ev-2');
  j.getBlocks()[0].payload = 'forged';
  assert.throws(() => j.verifyIntegrity(), DomainError);

  const eng = new DenyOverridesPolicyEngine([
    { ruleId: 'allow', tenantPrefix: 'org-', effect: 'ALLOW', priority: 1, expiresAtMs: 0 },
    { ruleId: 'deny', tenantPrefix: 'org-banned', effect: 'DENY', priority: 99, expiresAtMs: 0 },
  ]);
  assert.throws(() => eng.authorize('org-banned-1', 100), DomainError);

  const fsm = new PipelineStateMachine();
  assert.throws(() => fsm.transition('COMMITTED'), DomainError);

  const dedup = new SlidingIdempotencyFilter();
  assert.equal(dedup.acceptOrReject('k1', 'payload-a'), true);
  assert.equal(dedup.acceptOrReject('k1', 'payload-a'), false);
  assert.throws(() => dedup.acceptOrReject('k1', 'tampered'), DomainError);

  const red = redactSensitive('token=sk_live_secret12345678 key=AKIA1234567890ABCDEF');
  assert.equal(red.includes('sk_live_'), false);
});
