import { EPSILON_FLOOR } from './config.ts';
import { raiseDomainError } from './errors.ts';
import { DomainRecord } from './types_model.ts';

export function cleanIdentifier(raw: string): string {
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    if (code >= 32 && code < 127) out += raw[i];
  }
  out = out.trim();
  if (!out) raiseDomainError('ERR_EMPTY_IDENTIFIER', 'identifier empty after sanitization');
  if (out.length > 256) raiseDomainError('ERR_IDENTIFIER_TOO_LONG', 'identifier > 256 ASCII bytes');
  return out;
}

export function sanitizeRecord(rec: DomainRecord): DomainRecord {
  const cleanId = cleanIdentifier(rec.recordId);
  if (!Number.isFinite(rec.primary) || !Number.isFinite(rec.secondary) || !Number.isFinite(rec.ceiling)) {
    raiseDomainError('ERR_NON_FINITE_INPUT', 'non-finite field');
  }
  if (rec.primary < 0 || rec.secondary < 0 || rec.timestampMs < 0) {
    raiseDomainError('ERR_NEGATIVE_MAGNITUDE', 'negative magnitude rejected');
  }
  return new DomainRecord({
    recordId: cleanId,
    primary: Math.abs(rec.primary) < 1e-15 ? 0 : rec.primary,
    secondary: Math.abs(rec.secondary) < 1e-15 ? 0 : rec.secondary,
    ceiling: Math.max(EPSILON_FLOOR, rec.ceiling),
    timestampMs: rec.timestampMs,
    active: rec.active,
    tenant: cleanIdentifier(rec.tenant),
  });
}
