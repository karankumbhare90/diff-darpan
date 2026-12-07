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

export async function explainFindingWithAi(
  finding: Finding,
  codeHunk: string,
  provider?: AiProviderFn
): Promise<ExplainedFinding> {
  const { redactedCode, redactionCount } = redactSecrets(codeHunk);

  if (!provider) {
    return {
      finding,
      explanation: null,
      suggestedFix: null,
      confidence: null,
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
      return {
        finding,
        explanation: null,
        suggestedFix: null,
        confidence: null,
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
    return {
      finding,
      explanation: null,
      suggestedFix: null,
      confidence: null,
      aiUsed: false,
      postToGitHub: true,
      redactionCount,
    };
  }
}
