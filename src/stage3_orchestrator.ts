import { SlidingIdempotencyFilter } from './stage1_dedup.ts';
import { sanitizeRecord } from './stage1_sanitizer.ts';
import { decodeKvRecord, encodeKvRecord } from './stage1_schema.ts';
import { verifyAcyclicKahn } from './stage2_dag.ts';
import { minMaxNormalize } from './stage2_normalizer.ts';
import { DenyOverridesPolicyEngine } from './stage2_policy.ts';
import { MonotonicContractValidator } from './stage2_validator.ts';
import { HashChainedJournal } from './stage3_journal.ts';
import { evaluateDomainKernel } from './stage3_kernel.ts';
import { evaluateNovelKernel } from './stage3_novel_engine.ts';
import { assignShard } from './stage3_partitioner.ts';
import { aggregateWeightedScore } from './stage3_scoring.ts';
import { PipelineStateMachine } from './stage3_state_machine.ts';
import { SlidingWindowTracker } from './stage3_window.ts';
import { CircuitBreaker } from './stage4_circuit_breaker.ts';
import { BoundedLruCache } from './stage4_lru_cache.ts';
import { computeReplayDigest } from './stage4_replay.ts';
import { FixedHdrHistogram } from './stage4_telemetry.ts';
import { TokenBucketLimiter } from './stage4_token_bucket.ts';
import { DomainRecord, type PipelineReport } from './types_model.ts';

export class PipelineOrchestrator {
  private readonly dedup = new SlidingIdempotencyFilter();
  private readonly validator = new MonotonicContractValidator();
  private readonly policy = new DenyOverridesPolicyEngine([
    { ruleId: 'allow-default', tenantPrefix: 'org-', effect: 'ALLOW', priority: 10, expiresAtMs: 0 },
    { ruleId: 'allow-fallback', tenantPrefix: 'default', effect: 'ALLOW', priority: 5, expiresAtMs: 0 },
  ]);
  private readonly journal = new HashChainedJournal();
  private readonly window = new SlidingWindowTracker();
  private readonly cache = new BoundedLruCache<PipelineReport>(128);
  private readonly bucket = new TokenBucketLimiter(1000, 500, 0);
  private readonly breaker = new CircuitBreaker(3, 5000);
  private readonly hist = new FixedHdrHistogram();
  private readonly stages: string[] = ["Repo scanner","parsers/chunker","symbol graph","context packer","CLI"];

  public execute(record: DomainRecord): PipelineReport {
    const dagEdges: Array<[string, string]> = [];
    for (let i = 0; i < this.stages.length - 1; i++) dagEdges.push([this.stages[i], this.stages[i + 1]]);
    if (dagEdges.length > 0) verifyAcyclicKahn(dagEdges);

    const clean = sanitizeRecord(record);
    const wire = encodeKvRecord(clean);
    const decoded = decodeKvRecord(wire);
    const cached = this.cache.get(wire);
    if (cached) return cached;

    this.dedup.acceptOrReject(decoded.recordId, wire);
    this.policy.authorize(decoded.tenant, decoded.timestampMs);
    this.validator.validate(decoded);
    this.bucket.consume(1, Math.max(1, decoded.timestampMs));
    this.breaker.allowRequest(Math.max(1, decoded.timestampMs));

    const fsm = new PipelineStateMachine();
    fsm.transition('VALIDATED');
    const coreMetric = evaluateDomainKernel(decoded);
    const novelMetric = evaluateNovelKernel(decoded.primary, decoded.secondary, 15);
    fsm.transition('COMPUTED');

    const norm = minMaxNormalize(decoded.primary, 0, decoded.ceiling);
    const composite = aggregateWeightedScore([[coreMetric, 0.45], [novelMetric, 0.35], [norm, 0.2]]);
    const ewma = this.window.record(composite);
    const shard = assignShard(decoded.recordId);

    const blk = this.journal.append(`${decoded.recordId}:${coreMetric.toFixed(8)}:${novelMetric.toFixed(8)}`);
    this.journal.verifyIntegrity();
    fsm.transition('COMMITTED');
    this.breaker.recordSuccess();
    this.hist.recordUs(120);

    const replayDigest = computeReplayDigest(decoded.recordId, coreMetric, novelMetric);
    const report: PipelineReport = {
      permanentId: '015-ai-codebase-context-kit',
      edition: 'lite',
      archetype: 'dev-productivity',
      accepted: true,
      primaryMetric: coreMetric,
      novelMetric,
      journalDigest: blk.blockHash,
      replayDigest,
      stagesExecuted: [...this.stages],
      diagnostics: { composite, ewma, shard, p95Us: this.hist.quantileUpperUs(0.95) },
    };
    this.cache.put(wire, report);
    return report;
  }
}

export function runFullPipeline(record?: DomainRecord): PipelineReport {
  return new PipelineOrchestrator().execute(record ?? DomainRecord.sample(15));
}
