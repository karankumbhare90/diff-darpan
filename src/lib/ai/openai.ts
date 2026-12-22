import OpenAI from "openai";
import type { AiProviderFn } from "./explain";

export interface OpenAiUsageTracker {
  totalTokens: number;
  provider: AiProviderFn;
}

export function createOpenAiProvider(
  apiKey: string | undefined = process.env.OPENAI_API_KEY,
  model: string = process.env.AI_MODEL?.trim() || "gpt-4o-mini"
): OpenAiUsageTracker | undefined {
  if (!apiKey?.trim()) {
    return undefined;
  }

  const client = new OpenAI({ apiKey: apiKey.trim() });
  const tracker: OpenAiUsageTracker = {
    totalTokens: 0,
    provider: async ({ ruleId, message, codeHunk }) => {
      const completion = await client.chat.completions.create({
        model,
        response_format: { type: "json_object" },
        max_tokens: 350,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content:
              'You are a concise React code reviewer. Return JSON only with keys: "explanation" (max 60 words), "suggestedFix" (minimal code snippet), and "confidence" ("high" | "medium" | "low").',
          },
          {
            role: "user",
            content: `Rule: ${ruleId}\nMessage: ${message}\nCode:\n${codeHunk}`,
          },
        ],
      });

      tracker.totalTokens += completion.usage?.total_tokens ?? 0;
      return completion.choices[0]?.message?.content ?? "{}";
    },
  };

  return tracker;
}
