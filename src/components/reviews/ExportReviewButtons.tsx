"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

export interface ExportFindingItem {
  ruleId: string;
  severity: string;
  filePath: string;
  line: number;
  message: string;
  explanation: string | null;
  suggestedFix: string | null;
  status: string;
}

export function ExportReviewButtons({
  prNumber,
  prTitle,
  repoName,
  status,
  findings,
}: {
  prNumber: number;
  prTitle: string;
  repoName: string;
  status: string;
  findings: ExportFindingItem[];
}) {
  const [copied, setCopied] = useState(false);

  function buildMarkdown(): string {
    const lines = [
      `# DiffDarpan Review — ${repoName} #${prNumber}`,
      `**PR:** ${prTitle}`,
      `**Status:** ${status}`,
      `**Findings:** ${findings.length}`,
      "",
    ];
    for (const f of findings) {
      lines.push(
        `- **[${f.severity.toUpperCase()}]** \`${f.ruleId}\` — \`${f.filePath}:${f.line}\` (${f.status})`,
        `  ${f.message}`
      );
      if (f.explanation) lines.push(`  - *Why:* ${f.explanation}`);
      if (f.suggestedFix) {
        lines.push("  ```suggestion", `  ${f.suggestedFix}`, "  ```");
      }
    }
    return lines.join("\n");
  }

  async function handleCopyMarkdown() {
    await navigator.clipboard.writeText(buildMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownloadJson() {
    const payload = JSON.stringify(
      { repoName, prNumber, prTitle, status, findings },
      null,
      2
    );
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `diffdarpan-pr-${prNumber}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopyMarkdown}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-card border border-border text-[13px] font-medium text-ink hover:bg-background transition-colors"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-primary" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-muted-foreground" />
        )}
        {copied ? "Copied Markdown" : "Copy Markdown"}
      </button>
      <button
        type="button"
        onClick={handleDownloadJson}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-card border border-border text-[13px] font-medium text-ink hover:bg-background transition-colors"
      >
        <Download className="h-3.5 w-3.5 text-muted-foreground" />
        Export JSON
      </button>
    </div>
  );
}
