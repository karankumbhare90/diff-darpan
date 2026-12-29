import { describe, expect, it } from "vitest";
import { ExportReviewButtons } from "@/components/reviews/ExportReviewButtons";
import { RuleOverridesCard } from "@/components/rules/RuleOverridesCard";
import { WebhookActivityCard } from "@/components/settings/WebhookActivityCard";
import { formatGroupedReviewComment } from "@/lib/github/comments";
import { explainFindingWithAi } from "@/lib/ai/explain";

describe("PR #29 new features", () => {
  it("exports ExportReviewButtons, RuleOverridesCard, and WebhookActivityCard", () => {
    expect(typeof ExportReviewButtons).toBe("function");
    expect(typeof RuleOverridesCard).toBe("function");
    expect(typeof WebhookActivityCard).toBe("function");
  });

  it("formats GitHub suggestion blocks in PR review comments", () => {
    const md = formatGroupedReviewComment(
      [
        {
          finding: {
            ruleId: "react/no-array-index-key",
            category: "lists",
            severity: "warning",
            source: "static",
            filePath: "src/App.tsx",
            line: 12,
            message: "Avoid array index as key",
          },
          explanation: "Use a stable unique ID instead.",
          suggestedFix: "key={item.id}",
          confidence: "high",
          aiUsed: false,
          postToGitHub: true,
          redactionCount: 0,
        },
      ],
    );

    expect(md).toContain("```suggestion");
    expect(md).toContain("key={item.id}");
  });

  it("uses deterministic explanation and suggestedFix when no AI provider is passed", async () => {
    const result = await explainFindingWithAi(
      {
        ruleId: "a11y/img-alt",
        category: "a11y",
        severity: "error",
        source: "static",
        filePath: "src/Hero.tsx",
        line: 5,
        message: "Missing alt attribute",
      },
      '<img src="/hero.png" />'
    );

    expect(result.aiUsed).toBe(false);
    expect(result.explanation).toContain("alt text");
    expect(result.suggestedFix).toContain("alt=");
  });
});
