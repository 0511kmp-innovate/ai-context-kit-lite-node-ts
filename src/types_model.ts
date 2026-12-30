export interface DomainRecordInit {
  recordId: string;
  primary: number;
  secondary: number;
  ceiling: number;
  timestampMs: number;
  active?: boolean;
  tenant?: string;
}

export class DomainRecord {
  public readonly recordId: string;
  public readonly primary: number;
  public readonly secondary: number;
  public readonly ceiling: number;
  public readonly timestampMs: number;
  public readonly active: boolean;
  public readonly tenant: string;

  constructor(init: DomainRecordInit) {
    this.recordId = init.recordId;
    this.primary = init.primary;
    this.secondary = init.secondary;
    this.ceiling = init.ceiling;
    this.timestampMs = init.timestampMs;
    this.active = init.active ?? true;
    this.tenant = init.tenant ?? 'org-core';
  }

  public static sample(idx = 15): DomainRecord {
    return new DomainRecord({
      recordId: `ai-context-kit-${String(idx).padStart(4, '0')}`,
      primary: idx * 14 + 120,
      secondary: 24,
      ceiling: (idx + 5) * 100,
      timestampMs: 1750000000000 + idx * 1000,
      active: true,
      tenant: 'org-core',
    });
  }
}

export interface PipelineReport {
  permanentId: string;
  edition: string;
  archetype: string;
  accepted: boolean;
  primaryMetric: number;
  novelMetric: number;
  journalDigest: string;
  replayDigest: string;
  stagesExecuted: string[];
  diagnostics: Record<string, number>;
}
