import { describe, expect, it } from "vitest";
import { explainFindingWithAi, parseAiExplanation } from "../src/lib/ai/explain";
import { redactSecrets } from "../src/lib/ai/redact";
import type { Finding } from "../src/lib/review/types";

const sampleFinding: Finding = {
  ruleId: "security/no-dangerously-set-inner-html",
  category: "security",
  severity: "error",
  source: "static",
  filePath: "src/App.tsx",
  line: 12,
  message: "Avoid dangerouslySetInnerHTML",
};

describe("redactSecrets", () => {
  it("redacts API keys, tokens, secrets, and passwords", () => {
    const input = [
      'const OPENAI_API_KEY = "sk-123456";',
      "const DB_PASSWORD = 'my-secret-password';",
      'const normalVar = "hello";',
    ].join("\n");

    const { redactedCode, redactionCount } = redactSecrets(input);
    expect(redactionCount).toBe(2);
    expect(redactedCode).not.toContain("sk-123456");
    expect(redactedCode).not.toContain("my-secret-password");
    expect(redactedCode).toContain("[REDACTED]");
    expect(redactedCode).toContain('const normalVar = "hello";');
  });
});

describe("parseAiExplanation", () => {
  it("validates valid JSON and rejects invalid payloads", () => {
    const valid = JSON.stringify({
      explanation: "Unsanitized HTML can execute scripts.",
      suggestedFix: "<div>{text}</div>",
      confidence: "high",
    });

    expect(parseAiExplanation(valid)?.confidence).toBe("high");
    expect(parseAiExplanation("not-json")).toBeNull();
    expect(parseAiExplanation(JSON.stringify({ confidence: "invalid" }))).toBeNull();
  });
});

describe("explainFindingWithAi", () => {
  it("falls back to static-only when AI provider throws or returns invalid JSON", async () => {
    const result = await explainFindingWithAi(
      sampleFinding,
      'const API_KEY = "secret-123";',
      async () => {
        throw new Error("timeout");
      }
    );

    expect(result.aiUsed).toBe(false);
    expect(result.explanation).toBeTruthy();
    expect(result.suggestedFix).toBeTruthy();
    expect(result.redactionCount).toBe(1);
    expect(result.finding.severity).toBe("error");
  });

  it("keeps low-confidence explanations off GitHub", async () => {
    const result = await explainFindingWithAi(sampleFinding, "<div />", async () =>
      JSON.stringify({
        explanation: "Possible XSS risk.",
        suggestedFix: "<div>{safe}</div>",
        confidence: "low",
      })
    );

    expect(result.aiUsed).toBe(true);
    expect(result.confidence).toBe("low");
    expect(result.postToGitHub).toBe(false);
  });
});
