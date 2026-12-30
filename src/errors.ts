export interface ErrorDescriptor {
  readonly code: number;
  readonly severity: 'WARN' | 'ERROR' | 'CRITICAL';
  readonly retryable: boolean;
  readonly message: string;
}

export const ERROR_CATALOG: Record<string, ErrorDescriptor> = {
  ERR_NON_FINITE_INPUT_S1_00: {
    code: 2500,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Input contains NaN or Infinity [slot=0]',
  },
  ERR_NEGATIVE_MAGNITUDE_S2_01: {
    code: 2501,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Negative magnitude violates domain precondition [slot=1]',
  },
  ERR_ZERO_DENOMINATOR_S3_02: {
    code: 2502,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Denominator below clamped epsilon floor [slot=2]',
  },
  ERR_EMPTY_IDENTIFIER_S4_03: {
    code: 2503,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) Identifier string is blank or whitespace-only [slot=3]',
  },
  ERR_IDENTIFIER_TOO_LONG_S5_04: {
    code: 2504,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Identifier exceeds maximum 256-byte limit [slot=4]',
  },
  ERR_BATCH_CAPACITY_EXCEEDED_S1_05: {
    code: 2505,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Batch queue reached configured MAX_BATCH_LIMIT [slot=5]',
  },
  ERR_CACHE_EVICTED_LRU_S2_06: {
    code: 2506,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Bounded LRU cache evicted oldest cold key [slot=6]',
  },
  ERR_TOKEN_BUCKET_EMPTY_S3_07: {
    code: 2507,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (symbol graph) Monotonic token bucket exhausted burst allowance [slot=7]',
  },
  ERR_CIRCUIT_BREAKER_OPEN_S4_08: {
    code: 2508,
    severity: 'CRITICAL',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (context packer) Downstream adapter isolated in OPEN state [slot=8]',
  },
  ERR_DAG_CYCLE_DETECTED_S5_09: {
    code: 2509,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Kahn topological sort detected contract cycle [slot=9]',
  },
  ERR_IDEMPOTENCY_CONFLICT_S1_10: {
    code: 2510,
    severity: 'WARN',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Duplicate request key diverged in payload digest [slot=10]',
  },
  ERR_CHECKPOINT_HASH_MISMATCH_S2_11: {
    code: 2511,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Hash-chained audit log verification failed [slot=11]',
  },
  ERR_POLICY_EXPLICIT_DENY_S3_12: {
    code: 2512,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Explicit deny rule overrides matching allow rule [slot=12]',
  },
  ERR_EXPIRED_CAPABILITY_S4_13: {
    code: 2513,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) Authorization lease timestamp exceeded TTL [slot=13]',
  },
  ERR_WATERMARK_REGRESSION_S5_14: {
    code: 2514,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (CLI) Monotonic stream watermark moved backwards beyond max skew [slot=14]',
  },
  ERR_LEDGER_UNBALANCED_S1_15: {
    code: 2515,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Double-entry debits and credits do not sum to zero [slot=15]',
  },
  ERR_QUOTA_CEILING_REACHED_S2_16: {
    code: 2516,
    severity: 'ERROR',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Allocated spend or byte quota ceiling reached [slot=16]',
  },
  ERR_UNSUPPORTED_VERSION_S3_17: {
    code: 2517,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Schema version incompatible with runtime parser [slot=17]',
  },
  ERR_PAYLOAD_CORRUPT_CRC_S4_18: {
    code: 2518,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) CRC32C integrity digest did not match frame header [slot=18]',
  },
  ERR_INVALID_STATE_TRANSITION_S5_19: {
    code: 2519,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Requested state machine transition is not declared [slot=19]',
  },
  ERR_NON_FINITE_INPUT_S1_20: {
    code: 2520,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Input contains NaN or Infinity [slot=20]',
  },
  ERR_NEGATIVE_MAGNITUDE_S2_21: {
    code: 2521,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Negative magnitude violates domain precondition [slot=21]',
  },
  ERR_ZERO_DENOMINATOR_S3_22: {
    code: 2522,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Denominator below clamped epsilon floor [slot=22]',
  },
  ERR_EMPTY_IDENTIFIER_S4_23: {
    code: 2523,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) Identifier string is blank or whitespace-only [slot=23]',
  },
  ERR_IDENTIFIER_TOO_LONG_S5_24: {
    code: 2524,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Identifier exceeds maximum 256-byte limit [slot=24]',
  },
  ERR_BATCH_CAPACITY_EXCEEDED_S1_25: {
    code: 2525,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Batch queue reached configured MAX_BATCH_LIMIT [slot=25]',
  },
  ERR_CACHE_EVICTED_LRU_S2_26: {
    code: 2526,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Bounded LRU cache evicted oldest cold key [slot=26]',
  },
  ERR_TOKEN_BUCKET_EMPTY_S3_27: {
    code: 2527,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (symbol graph) Monotonic token bucket exhausted burst allowance [slot=27]',
  },
  ERR_CIRCUIT_BREAKER_OPEN_S4_28: {
    code: 2528,
    severity: 'CRITICAL',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (context packer) Downstream adapter isolated in OPEN state [slot=28]',
  },
  ERR_DAG_CYCLE_DETECTED_S5_29: {
    code: 2529,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Kahn topological sort detected contract cycle [slot=29]',
  },
  ERR_IDEMPOTENCY_CONFLICT_S1_30: {
    code: 2530,
    severity: 'WARN',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Duplicate request key diverged in payload digest [slot=30]',
  },
  ERR_CHECKPOINT_HASH_MISMATCH_S2_31: {
    code: 2531,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Hash-chained audit log verification failed [slot=31]',
  },
  ERR_POLICY_EXPLICIT_DENY_S3_32: {
    code: 2532,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Explicit deny rule overrides matching allow rule [slot=32]',
  },
  ERR_EXPIRED_CAPABILITY_S4_33: {
    code: 2533,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) Authorization lease timestamp exceeded TTL [slot=33]',
  },
  ERR_WATERMARK_REGRESSION_S5_34: {
    code: 2534,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (CLI) Monotonic stream watermark moved backwards beyond max skew [slot=34]',
  },
  ERR_LEDGER_UNBALANCED_S1_35: {
    code: 2535,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Double-entry debits and credits do not sum to zero [slot=35]',
  },
  ERR_QUOTA_CEILING_REACHED_S2_36: {
    code: 2536,
    severity: 'ERROR',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Allocated spend or byte quota ceiling reached [slot=36]',
  },
  ERR_UNSUPPORTED_VERSION_S3_37: {
    code: 2537,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Schema version incompatible with runtime parser [slot=37]',
  },
  ERR_PAYLOAD_CORRUPT_CRC_S4_38: {
    code: 2538,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) CRC32C integrity digest did not match frame header [slot=38]',
  },
  ERR_INVALID_STATE_TRANSITION_S5_39: {
    code: 2539,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Requested state machine transition is not declared [slot=39]',
  },
  ERR_NON_FINITE_INPUT_S1_40: {
    code: 2540,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Input contains NaN or Infinity [slot=40]',
  },
  ERR_NEGATIVE_MAGNITUDE_S2_41: {
    code: 2541,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Negative magnitude violates domain precondition [slot=41]',
  },
  ERR_ZERO_DENOMINATOR_S3_42: {
    code: 2542,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Denominator below clamped epsilon floor [slot=42]',
  },
  ERR_EMPTY_IDENTIFIER_S4_43: {
    code: 2543,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) Identifier string is blank or whitespace-only [slot=43]',
  },
  ERR_IDENTIFIER_TOO_LONG_S5_44: {
    code: 2544,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Identifier exceeds maximum 256-byte limit [slot=44]',
  },
  ERR_BATCH_CAPACITY_EXCEEDED_S1_45: {
    code: 2545,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Batch queue reached configured MAX_BATCH_LIMIT [slot=45]',
  },
  ERR_CACHE_EVICTED_LRU_S2_46: {
    code: 2546,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Bounded LRU cache evicted oldest cold key [slot=46]',
  },
  ERR_TOKEN_BUCKET_EMPTY_S3_47: {
    code: 2547,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (symbol graph) Monotonic token bucket exhausted burst allowance [slot=47]',
  },
  ERR_CIRCUIT_BREAKER_OPEN_S4_48: {
    code: 2548,
    severity: 'CRITICAL',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (context packer) Downstream adapter isolated in OPEN state [slot=48]',
  },
  ERR_DAG_CYCLE_DETECTED_S5_49: {
    code: 2549,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Kahn topological sort detected contract cycle [slot=49]',
  },
  ERR_IDEMPOTENCY_CONFLICT_S1_50: {
    code: 2550,
    severity: 'WARN',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Duplicate request key diverged in payload digest [slot=50]',
  },
  ERR_CHECKPOINT_HASH_MISMATCH_S2_51: {
    code: 2551,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Hash-chained audit log verification failed [slot=51]',
  },
  ERR_POLICY_EXPLICIT_DENY_S3_52: {
    code: 2552,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Explicit deny rule overrides matching allow rule [slot=52]',
  },
  ERR_EXPIRED_CAPABILITY_S4_53: {
    code: 2553,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) Authorization lease timestamp exceeded TTL [slot=53]',
  },
  ERR_WATERMARK_REGRESSION_S5_54: {
    code: 2554,
    severity: 'WARN',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (CLI) Monotonic stream watermark moved backwards beyond max skew [slot=54]',
  },
  ERR_LEDGER_UNBALANCED_S1_55: {
    code: 2555,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Double-entry debits and credits do not sum to zero [slot=55]',
  },
  ERR_QUOTA_CEILING_REACHED_S2_56: {
    code: 2556,
    severity: 'ERROR',
    retryable: true,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Allocated spend or byte quota ceiling reached [slot=56]',
  },
  ERR_UNSUPPORTED_VERSION_S3_57: {
    code: 2557,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Schema version incompatible with runtime parser [slot=57]',
  },
  ERR_PAYLOAD_CORRUPT_CRC_S4_58: {
    code: 2558,
    severity: 'CRITICAL',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) CRC32C integrity digest did not match frame header [slot=58]',
  },
  ERR_INVALID_STATE_TRANSITION_S5_59: {
    code: 2559,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (CLI) Requested state machine transition is not declared [slot=59]',
  },
  ERR_NON_FINITE_INPUT_S1_60: {
    code: 2560,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (Repo scanner) Input contains NaN or Infinity [slot=60]',
  },
  ERR_NEGATIVE_MAGNITUDE_S2_61: {
    code: 2561,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (parsers/chunker) Negative magnitude violates domain precondition [slot=61]',
  },
  ERR_ZERO_DENOMINATOR_S3_62: {
    code: 2562,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (symbol graph) Denominator below clamped epsilon floor [slot=62]',
  },
  ERR_EMPTY_IDENTIFIER_S4_63: {
    code: 2563,
    severity: 'ERROR',
    retryable: false,
    message: '[015-ai-codebase-context-kit] (context packer) Identifier string is blank or whitespace-only [slot=63]',
  },
};

export class DomainError extends Error {
  public readonly key: string;
  public readonly code: number;
  public readonly severity: string;
  public readonly retryable: boolean;

  constructor(key: string, detail = '') {
    const meta = ERROR_CATALOG[key] ?? ERROR_CATALOG['ERR_NON_FINITE_INPUT_S1_00'];
    super(`[${key}#${meta.code}] ${meta.message} :: ${detail}`.trim());
    this.name = 'DomainError';
    this.key = key;
    this.code = meta.code;
    this.severity = meta.severity;
    this.retryable = meta.retryable;
  }
}

export function raiseDomainError(prefix: string, detail = ''): never {
  const key = Object.keys(ERROR_CATALOG).find((k) => k.startsWith(prefix)) ?? Object.keys(ERROR_CATALOG)[0];
  throw new DomainError(key, detail);
}
