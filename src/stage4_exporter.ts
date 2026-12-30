const SECRET_RE = /(AKIA[0-9A-Z]{16}|sk_live_[0-9a-zA-Z]{12,}|ghp_[0-9a-zA-Z]{16,}|Bearer\s+[A-Za-z0-9._-]+)/g;

export function redactSensitive(text: string): string {
  return text.replace(SECRET_RE, '[REDACTED]');
}

export function exportRedactedJson(payload: Record<string, unknown>): string {
  return redactSensitive(JSON.stringify(payload));
}

export function formatPrometheusGauge(metricName: string, label: string, value: number): string {
  const safeName = metricName.replace(/[^a-zA-Z0-9_]/g, '_');
  return `# TYPE ${safeName} gauge\n${safeName}{repo="${redactSensitive(label)}"} ${value.toFixed(6)}\n`;
}
