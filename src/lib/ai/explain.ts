import { z } from "zod";
import { redactSecrets } from "./redact";
import type { Finding } from "@/lib/review/types";

export const AiExplanationSchema = z.object({
  explanation: z.string().min(1).max(400),
  suggestedFix: z.string().min(1).max(1000),
  confidence: z.enum(["high", "medium", "low"]),
});

export type AiExplanation = z.infer<typeof AiExplanationSchema>;

export interface ExplainedFinding {
  finding: Finding;
  explanation: string | null;
  suggestedFix: string | null;
  confidence: "high" | "medium" | "low" | null;
  aiUsed: boolean;
  postToGitHub: boolean;
  redactionCount: number;
}

export type AiProviderFn = (input: {
  ruleId: string;
  message: string;
  codeHunk: string;
}) => Promise<string>;

export function parseAiExplanation(rawJson: string): AiExplanation | null {
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    const result = AiExplanationSchema.safeParse(parsed);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

const DETERMINISTIC_FIXES: Record<
  string,
  { explanation: string; suggestedFix: string }
> = {
  "react-hooks/exhaustive-deps": {
    explanation:
      "Include all referenced reactive values in the hook dependency array to avoid stale closures.",
    suggestedFix: "// Add missing dependencies to the dependency array: [dep1, dep2]",
  },
  "react/no-array-index-key": {
    explanation:
      "Using array indices as keys can break component state when items are reordered or removed. Use a stable unique ID instead.",
    suggestedFix: "key={item.id}",
  },
  "security/no-dangerously-set-innerhtml": {
    explanation:
      "Rendering raw HTML with dangerouslySetInnerHTML exposes the app to XSS. Sanitize with DOMPurify or render plain JSX.",
    suggestedFix: "{/* Render sanitized content or plain text instead of dangerouslySetInnerHTML */}",
  },
  "a11y/img-alt": {
    explanation:
      "Images must have descriptive alt text for screen readers (or alt=\"\" for decorative images).",
    suggestedFix: '<img src={src} alt="Descriptive text" />',
  },
  "typescript/no-explicit-any": {
    explanation:
      "Avoid `any` as it disables type checking. Use `unknown` or a specific interface.",
    suggestedFix: "unknown",
  },
};

function getDeterministicFix(finding: Finding): {
  explanation: string;
  suggestedFix: string;
} {
  return (
    DETERMINISTIC_FIXES[finding.ruleId] ?? {
      explanation: finding.message,
      suggestedFix: `// Fix ${finding.ruleId} at line ${finding.line}`,
    }
  );
}

export async function explainFindingWithAi(
  finding: Finding,
  codeHunk: string,
  provider?: AiProviderFn
): Promise<ExplainedFinding> {
  const { redactedCode, redactionCount } = redactSecrets(codeHunk);

  if (!provider) {
    const fallback = getDeterministicFix(finding);
    return {
      finding,
      explanation: fallback.explanation,
      suggestedFix: fallback.suggestedFix,
      confidence: "high",
      aiUsed: false,
      postToGitHub: true,
      redactionCount,
    };
  }

  try {
    const raw = await provider({
      ruleId: finding.ruleId,
      message: finding.message,
      codeHunk: redactedCode,
    });
    const validated = parseAiExplanation(raw);

    if (!validated) {
      const fallback = getDeterministicFix(finding);
      return {
        finding,
        explanation: fallback.explanation,
        suggestedFix: fallback.suggestedFix,
        confidence: "high",
        aiUsed: false,
        postToGitHub: true,
        redactionCount,
      };
    }

    return {
      finding,
      explanation: validated.explanation,
      suggestedFix: validated.suggestedFix,
      confidence: validated.confidence,
      aiUsed: true,
      postToGitHub: validated.confidence !== "low",
      redactionCount,
    };
  } catch {
    const fallback = getDeterministicFix(finding);
    return {
      finding,
      explanation: fallback.explanation,
      suggestedFix: fallback.suggestedFix,
      confidence: "high",
      aiUsed: false,
      postToGitHub: true,
      redactionCount,
    };
  }
}
