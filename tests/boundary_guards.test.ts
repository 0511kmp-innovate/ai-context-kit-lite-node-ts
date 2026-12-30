import test from 'node:test';
import assert from 'node:assert/strict';
import { DomainError } from '../src/errors.ts';
import { DenyOverridesPolicyEngine } from '../src/stage2_policy.ts';
import { evaluateDomainKernel } from '../src/stage3_kernel.ts';
import { PipelineOrchestrator } from '../src/stage3_orchestrator.ts';
import { DomainRecord } from '../src/types_model.ts';

test('rejects NaN, Inf, negative, blank id & expired policy', () => {
  for (const bad of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, -0.01]) {
    assert.throws(() => evaluateDomainKernel(new DomainRecord({ recordId: 'bad', primary: bad, secondary: 1, ceiling: 100, timestampMs: 1 })), DomainError);
  }
  const orch = new PipelineOrchestrator();
  assert.throws(() => orch.execute(new DomainRecord({ recordId: '   ', primary: 10, secondary: 1, ceiling: 100, timestampMs: 1 })), DomainError);
  const pol = new DenyOverridesPolicyEngine([{ ruleId: 'exp', tenantPrefix: 'org-', effect: 'ALLOW', priority: 10, expiresAtMs: 100 }]);
  assert.throws(() => pol.authorize('org-1', 500), DomainError);
});
