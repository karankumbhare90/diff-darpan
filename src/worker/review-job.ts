import { explainFindingWithAi, type AiProviderFn, type ExplainedFinding } from "@/lib/ai/explain";
import { formatGroupedReviewComment } from "@/lib/github/comments";
import { parseUnifiedDiff, shouldReviewFile } from "@/lib/github/diff";
import { runStaticReview } from "@/lib/review/engine";
import { computeCheckConclusion } from "@/lib/review/scoring";
import type { BlockOnSetting, CheckConclusion } from "@/lib/review/types";

export interface RunReviewJobInput {
  diffText: string;
  fileContents: Record<string, string>;
  blockOn?: BlockOnSetting;
  disabledRuleIds?: Set<string>;
  dryRun?: boolean;
  aiProvider?: AiProviderFn;
}

export interface RunReviewJobResult {
  status: "completed" | "skipped";
  skipReason?: string;
  filesReviewed: number;
  filesSkipped: number;
  checkConclusion: CheckConclusion;
  explainedFindings: ExplainedFinding[];
  commentBody: string;
  postedToGitHub: boolean;
}

export async function runReviewJob(
  input: RunReviewJobInput
): Promise<RunReviewJobResult> {
  const parsedFiles = parseUnifiedDiff(input.diffText);
  const reviewableInputs = [];
  let filesSkipped = 0;

  for (const file of parsedFiles) {
    const content = input.fileContents[file.filePath] ?? "";
    const check = shouldReviewFile(file.filePath, content);
    if (!check.reviewable) {
      filesSkipped += 1;
      continue;
    }
    reviewableInputs.push({
      filePath: file.filePath,
      content,
      addedLines: file.addedLines,
    });
  }

  if (reviewableInputs.length === 0) {
    return {
      status: "skipped",
      skipReason: "no-reviewable-react-files",
      filesReviewed: 0,
      filesSkipped,
      checkConclusion: "success",
      explainedFindings: [],
      commentBody: formatGroupedReviewComment([], { filesSkipped }),
      postedToGitHub: false,
    };
  }

  const staticFindings = runStaticReview(
    reviewableInputs,
    undefined,
    input.disabledRuleIds
  );

  const explainedFindings = await Promise.all(
    staticFindings.map((finding) => {
      const content = input.fileContents[finding.filePath] ?? "";
      const lines = content.split(/\r?\n/);
      const start = Math.max(0, finding.line - 6);
      const end = Math.min(lines.length, finding.line + 5);
      const hunk = lines.slice(start, end).join("\n");
      return explainFindingWithAi(finding, hunk, input.aiProvider);
    })
  );

  const checkConclusion = computeCheckConclusion(
    staticFindings,
    input.blockOn ?? "error"
  );

  const aiUnavailable =
    staticFindings.length > 0 && explainedFindings.every((f) => !f.aiUsed);

  const commentBody = formatGroupedReviewComment(explainedFindings, {
    filesSkipped,
    aiUnavailable: Boolean(input.aiProvider) && aiUnavailable,
  });

  return {
    status: "completed",
    filesReviewed: reviewableInputs.length,
    filesSkipped,
    checkConclusion,
    explainedFindings,
    commentBody,
    postedToGitHub: !input.dryRun,
  };
}
