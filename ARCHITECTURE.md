# Architecture — AI Codebase Context Kit

## Pipeline Mapping
1. **Stage 1 — Repo scanner**
2. **Stage 2 — parsers/chunker**
3. **Stage 3 — symbol graph**
4. **Stage 4 — context packer**
5. **Stage 5 — CLI**

## Module Inventory (46 Source, Test & Benchmark Files)
| File | Pipeline Layer | Lines | Responsibility |
| --- | --- | ---: | --- |
| `src/index.ts` | Foundation | 5 | Package barrel exporting pipeline orchestrator & novel kernel. |
| `src/errors.ts` | Foundation | 415 | Typed 64-entry TypeScript domain error catalog. |
| `src/config.ts` | Foundation | 40 | Edition capacity bounds, epsilon floors & calibration presets. |
| `src/types_model.ts` | Foundation | 54 | Canonical DomainRecord class & PipelineReport contract. |
| `src/math_primitives.ts` | Foundation | 57 | Neumaier summation, Welford variance, SplitMix64, log-sum-exp & quantiles. |
| `src/checksums.ts` | Foundation | 52 | 256-entry Castagnoli CRC32C table & SHA-256 chain digest helper. |
| `src/stage1_schema.ts` | Stage 1: Repo scanner | 34 | Canonical KV codec & schema version verifier. |
| `src/stage1_sanitizer.ts` | Stage 1: Repo scanner | 34 | ASCII control-char cleaner & IEEE-754 finite/subnormal scrubber. |
| `src/stage1_framer.ts` | Stage 1: Repo scanner | 31 | Byte-bounded batch framer with backpressure flush boundaries. |
| `src/stage1_dedup.ts` | Stage 1: Repo scanner | 27 | Dual-generation sliding idempotency filter detecting replay payload tampering. |
| `src/stage1_adapter.ts` | Stage 1: Repo scanner | 17 | Bounded in-memory intake queue adapter isolated from domain kernels. |
| `src/stage1_vectors.ts` | Stage 1: Repo scanner | 10 | Golden intake fixtures tailored to AI Codebase Context Kit. |
| `src/stage2_validator.ts` | Stage 2: parsers/chunker | 21 | Monotonic timestamp & cross-field precondition verifier. |
| `src/stage2_policy.ts` | Stage 2: parsers/chunker | 28 | Priority-sorted Deny-Overrides policy engine with TTL expiration. |
| `src/stage2_normalizer.ts` | Stage 2: parsers/chunker | 14 | Canonical min-max normalizer & basis-point integer scaler. |
| `src/stage2_dag.ts` | Stage 2: parsers/chunker | 32 | Kahn topological DAG acyclicity verifier. |
| `src/stage2_quarantine.ts` | Stage 2: parsers/chunker | 34 | Bounded Dead-Letter Quarantine Queue with exponential retry timing. |
| `src/stage2_rules_lut.ts` | Stage 2: parsers/chunker | 26 | Calibrated decision weights & thresholds for AI Codebase Context Kit. |
| `src/stage3_kernel.ts` | Stage 3: symbol graph | 22 | Primary dev-productivity computational kernel. |
| `src/stage3_novel_engine.ts` | Stage 3: symbol graph | 20 | Domain-specific novel algorithm (saas-entitlement-dunning) |
| `src/stage3_state_machine.ts` | Stage 3: symbol graph | 25 | Deterministic Finite Automaton enforcing legal lifecycle transitions. |
| `src/stage3_scoring.ts` | Stage 3: symbol graph | 7 | Neumaier-compensated multi-factor risk & confidence scorer. |
| `src/stage3_partitioner.ts` | Stage 3: symbol graph | 7 | Jump Consistent Hash shard partitioner. |
| `src/stage3_journal.ts` | Stage 3: symbol graph | 40 | Tamper-evident SHA-256 hash-chained ledger. |
| `src/stage3_window.ts` | Stage 3: symbol graph | 20 | Bounded monotonic sliding-window tracker with EWMA. |
| `src/stage3_solver_lut.ts` | Stage 3: symbol graph | 3 | Repo-specific mathematical tuning constants. |
| `src/stage4_lru_cache.ts` | Stage 4: context packer | 39 | O(1) bounded LRU cache tracking hits, misses & evictions. |
| `src/stage4_token_bucket.ts` | Stage 4: context packer | 23 | Continuous monotonic-clock Token Bucket rate limiter. |
| `src/stage4_circuit_breaker.ts` | Stage 4: context packer | 34 | CLOSED -> OPEN -> HALF_OPEN circuit breaker FSM. |
| `src/stage4_exporter.ts` | Stage 4: context packer | 14 | Prometheus exposition formatter & secret-redacting serializer. |
| `src/stage4_pro_scheduler.ts` | Stage 5: CLI | 25 | Weighted deficit fair-queue scheduler. |
| `src/stage4_telemetry.ts` | Stage 5: CLI | 30 | Fixed-bucket HDR latency histogram. |
| `src/stage4_replay.ts` | Stage 5: CLI | 5 | Deterministic checkpoint digest replay verifier. |
| `src/stage3_orchestrator.ts` | Stage 3: symbol graph | 91 | Pure Stage 1->N DAG pipeline coordinator. |
| `src/cliEntrypoint.ts` | Pipeline | 11 | Standalone CLI entrypoint emitting deterministic JSON. |
| `tests/unit_core.test.ts` | Verification Suite | 20 | Core Stage & Codec Unit Tests |
| `tests/domain_novel.test.ts` | Verification Suite | 9 | Novel Domain Kernel Tests (saas-entitlement-dunning) |
| `tests/boundary_guards.test.ts` | Verification Suite | 17 | IEEE-754 & Boundary Guards |
| `tests/property_invariants.test.ts` | Verification Suite | 20 | Seeded SplitMix64 Property Tests |
| `tests/integration_pipeline.test.ts` | Verification Suite | 14 | End-to-End Integration & Quarantine Flow |
| `tests/adversarial_corruption.test.ts` | Verification Suite | 35 | Adversarial Security & Tamper Tests |
| `tests/concurrency_churn.test.ts` | Verification Suite | 30 | Real LRU, Token Bucket, Breaker & Histogram Tests |
| `tests/smoke_cli.test.ts` | Verification Suite | 7 | CLI & Contract Smoke Test |
| `benchmarks/steadyState.ts` | Benchmarks | 11 | 10,000-iteration kernel + novel engine steady-state latency benchmark. |
| `benchmarks/scaleMemory.ts` | Benchmarks | 11 | Bounded cache & hash journal memory ceiling benchmark. |
| `examples/quickstart.ts` | Examples | 3 | Minimal runnable quickstart example. |
