import test from 'node:test';
import assert from 'node:assert/strict';
import { DomainError } from '../src/errors.ts';
import * as novel from '../src/stage3_novel_engine.ts';

test('novel deterministic rollout bucket & capped exponential retry', () => {
  assert.equal(novel.featureRolloutBps('org-1', 'flag-a'), novel.featureRolloutBps('org-1', 'flag-a'));
  assert.equal(novel.exponentialRetryDelayMs(12, 250, 10000), 10000);
});
