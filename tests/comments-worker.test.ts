import { describe, expect, it } from "vitest";
import { formatGroupedReviewComment } from "../src/lib/github/comments";
import { runReviewJob } from "../src/worker/review-job";

describe("formatGroupedReviewComment", () => {
  it("returns a short success message when there are 0 findings", () => {
    const body = formatGroupedReviewComment([]);
    expect(body).toContain("No React findings in the changed files.");
  });
});

describe("runReviewJob", () => {
  it("skips PRs with no reviewable React/TS files", async () => {
    const diff = [
      "diff --git a/package-lock.json b/package-lock.json",
      "+++ b/package-lock.json",
      "@@ -1,1 +1,1 @@",
      '+  "version": "1.0.0"',
    ].join("\n");

    const result = await runReviewJob({
      diffText: diff,
      fileContents: { "package-lock.json": '{"version":"1.0.0"}' },
      dryRun: true,
    });

    expect(result.status).toBe("skipped");
    expect(result.skipReason).toBe("no-reviewable-react-files");
    expect(result.checkConclusion).toBe("success");
    expect(result.postedToGitHub).toBe(false);
  });

  it("runs static rules, respects dryRun, and formats one grouped comment", async () => {
    const diff = [
      "diff --git a/src/Avatar.tsx b/src/Avatar.tsx",
      "+++ b/src/Avatar.tsx",
      "@@ -1,1 +1,2 @@",
      " export function Avatar() {",
      '+  return <img src="/a.png" />;',
      " }",
    ].join("\n");

    const result = await runReviewJob({
      diffText: diff,
      fileContents: {
        "src/Avatar.tsx": 'export function Avatar() {\n  return <img src="/a.png" />;\n}',
      },
      blockOn: "warning",
      dryRun: true,
    });

    expect(result.status).toBe("completed");
    expect(result.filesReviewed).toBe(1);
    expect(result.explainedFindings).toHaveLength(1);
    expect(result.checkConclusion).toBe("failure");
    expect(result.postedToGitHub).toBe(false);
    expect(result.commentBody).toContain("a11y/img-alt");
  });
});
