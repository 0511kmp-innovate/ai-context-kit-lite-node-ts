import { raiseDomainError } from './errors.ts';
import { DomainRecord } from './types_model.ts';

export function encodeKvRecord(rec: DomainRecord): string {
  if (!rec.recordId.trim()) raiseDomainError('ERR_EMPTY_IDENTIFIER', 'blank recordId');
  return `v=1|id=${rec.recordId}|p=${rec.primary.toFixed(6)}|s=${rec.secondary.toFixed(6)}|c=${rec.ceiling.toFixed(6)}|ts=${rec.timestampMs}|act=${rec.active ? 1 : 0}|ten=${rec.tenant}`;
}

export function decodeKvRecord(raw: string): DomainRecord {
  if (!raw || raw.length > 4096) raiseDomainError('ERR_IDENTIFIER_TOO_LONG', 'invalid frame');
  const map: Record<string, string> = {};
  for (const tok of raw.trim().split('|')) {
    const eq = tok.indexOf('=');
    if (eq <= 0) raiseDomainError('ERR_UNSUPPORTED_VERSION', `malformed field ${tok}`);
    map[tok.slice(0, eq).trim()] = tok.slice(eq + 1).trim();
  }
  if (map['v'] !== '1') raiseDomainError('ERR_UNSUPPORTED_VERSION', `unsupported version ${map['v']}`);
  const prim = Number(map['p']);
  const sec = Number(map['s']);
  const ceil = Number(map['c']);
  const ts = Number(map['ts']);
  if (!map['id'] || !Number.isFinite(prim) || !Number.isFinite(sec) || !Number.isFinite(ceil) || !Number.isFinite(ts)) {
    raiseDomainError('ERR_UNSUPPORTED_VERSION', 'invalid codec scalar');
  }
  return new DomainRecord({
    recordId: map['id'],
    primary: prim,
    secondary: sec,
    ceiling: ceil,
    timestampMs: ts,
    active: (map['act'] ?? '1') === '1',
    tenant: map['ten'] || 'default',
  });
}
