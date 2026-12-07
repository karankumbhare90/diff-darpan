import { deduplicateAndSortFindings } from "./dedupe";
import { MVP_RULES } from "./rules/mvp-rules";
import type { Finding, RuleDefinition } from "./types";

export interface ReviewFileInput {
  filePath: string;
  content: string;
  addedLines: Set<number>;
}

export function runStaticReview(
  files: ReviewFileInput[],
  rules: RuleDefinition[] = MVP_RULES,
  disabledRuleIds: Set<string> = new Set()
): Finding[] {
  const allFindings: Finding[] = [];
  const activeRules = rules.filter((r) => !disabledRuleIds.has(r.id));

  for (const file of files) {
    for (const rule of activeRules) {
      const findings = rule.run({
        filePath: file.filePath,
        content: file.content,
        addedLines: file.addedLines,
      });
      allFindings.push(...findings);
    }
  }

  return deduplicateAndSortFindings(allFindings);
}
