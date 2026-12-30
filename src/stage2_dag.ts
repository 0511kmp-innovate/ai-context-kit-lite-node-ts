import { raiseDomainError } from './errors.ts';

export function verifyAcyclicKahn(edges: Array<[string, string]>): string[] {
  const nodes = new Set<string>();
  const adj = new Map<string, string[]>();
  const indeg = new Map<string, number>();

  for (const [src, dst] of edges) {
    nodes.add(src);
    nodes.add(dst);
    adj.set(src, [...(adj.get(src) ?? []), dst]);
    if (!adj.has(dst)) adj.set(dst, []);
    indeg.set(dst, (indeg.get(dst) ?? 0) + 1);
    if (!indeg.has(src)) indeg.set(src, 0);
  }

  const queue = Array.from(nodes).filter((n) => (indeg.get(n) ?? 0) === 0).sort();
  const order: string[] = [];
  while (queue.length > 0) {
    const u = queue.shift()!;
    order.push(u);
    for (const v of [...(adj.get(u) ?? [])].sort()) {
      const next = (indeg.get(v) ?? 0) - 1;
      indeg.set(v, next);
      if (next === 0) queue.push(v);
    }
  }
  if (order.length !== nodes.size) {
    raiseDomainError('ERR_DAG_CYCLE_DETECTED', `processed ${order.length} of ${nodes.size} nodes`);
  }
  return order;
}
