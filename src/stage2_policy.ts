import { raiseDomainError } from './errors.ts';

export interface PolicyRule {
  ruleId: string;
  tenantPrefix: string;
  effect: 'ALLOW' | 'DENY';
  priority: number;
  expiresAtMs: number;
}

export class DenyOverridesPolicyEngine {
  private readonly rules: PolicyRule[];
  constructor(rules: PolicyRule[]) {
    this.rules = [...rules].sort((a, b) => (b.priority !== a.priority ? b.priority - a.priority : a.effect === 'DENY' ? -1 : 1));
  }

  public authorize(tenant: string, nowMs: number): PolicyRule {
    let matchedAllow: PolicyRule | null = null;
    for (const r of this.rules) {
      if (!tenant.startsWith(r.tenantPrefix)) continue;
      if (r.expiresAtMs > 0 && nowMs > r.expiresAtMs) raiseDomainError('ERR_EXPIRED_CAPABILITY', `rule ${r.ruleId} expired`);
      if (r.effect === 'DENY') raiseDomainError('ERR_POLICY_EXPLICIT_DENY', `explicit deny rule ${r.ruleId}`);
      if (r.effect === 'ALLOW' && matchedAllow === null) matchedAllow = r;
    }
    if (!matchedAllow) raiseDomainError('ERR_POLICY_EXPLICIT_DENY', `no matching allow for ${tenant}`);
    return matchedAllow;
  }
}
