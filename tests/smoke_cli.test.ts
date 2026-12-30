import test from 'node:test';
import assert from 'node:assert/strict';
import { runCli } from '../src/cliEntrypoint.ts';

test('CLI runner returns exit code 0', () => {
  assert.equal(runCli(), 0);
});
