import { siteConfig } from "@/lib/config";
import type { ExplainedFinding } from "@/lib/ai/explain";

export function formatGroupedReviewComment(
  items: ExplainedFinding[],
  options?: { filesSkipped?: number; aiUnavailable?: boolean }
): string {
  const header = `### ${siteConfig.siteName} Review`;

  if (items.length === 0) {
    return `${header}\n\nNo React findings in the changed files.`;
  }

  const lines: string[] = [
    header,
    "",
    `Found **${items.length}** ${items.length === 1 ? "issue" : "issues"} in changed lines:`,
    "",
  ];

  if (options?.aiUnavailable) {
    lines.push("> *AI explanation unavailable — showing deterministic static findings.*", "");
  }

  if (options?.filesSkipped && options.filesSkipped > 0) {
    lines.push(`> *Skipped ${options.filesSkipped} non-reviewable or generated files.*`, "");
  }

  for (const item of items) {
    const { finding } = item;
    lines.push(
      `- **[${finding.severity.toUpperCase()}]** \`${finding.ruleId}\` — \`${finding.filePath}:${finding.line}\``,
      `  ${finding.message}`
    );

    if (item.postToGitHub && item.explanation) {
      lines.push(`  - *Why:* ${item.explanation}`);
      if (item.suggestedFix) {
        lines.push("  ```suggestion", `  ${item.suggestedFix}`, "  ```");
      }
    }
  }

  return lines.join("\n");
}
