import { DomainRecord } from './types_model.ts';

export function buildGoldenVectors(): DomainRecord[] {
  const base = 15;
  return [
    DomainRecord.sample(base),
    new DomainRecord({ recordId: 'ai-context-kit-edge-low', primary: 0, secondary: 1, ceiling: 100, timestampMs: 1750000001000 }),
    new DomainRecord({ recordId: 'ai-context-kit-edge-high', primary: 9500, secondary: 250, ceiling: 10000, timestampMs: 1750000002000 }),
  ];
}
