import type { Finding, Severity } from "./types";

const SEVERITY_RANK: Record<Severity, number> = {
  error: 3,
  warning: 2,
  suggestion: 1,
};

export function deduplicateAndSortFindings(findings: Finding[]): Finding[] {
  const byKey = new Map<string, Finding>();

  for (const finding of findings) {
    const key = `${finding.ruleId}::${finding.filePath}::${finding.line}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, finding);
      continue;
    }

    if (SEVERITY_RANK[finding.severity] > SEVERITY_RANK[existing.severity]) {
      byKey.set(key, finding);
    }
  }

  return Array.from(byKey.values()).sort((a, b) => {
    const sevDiff = SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity];
    if (sevDiff !== 0) return sevDiff;

    const fileDiff = a.filePath.localeCompare(b.filePath);
    if (fileDiff !== 0) return fileDiff;

    return a.line - b.line;
  });
}
