import { describe, expect, it } from "vitest";
import { createOpenAiProvider } from "../src/lib/ai/openai";
import { normalizePrivateKey } from "../src/lib/github/app";

describe("createOpenAiProvider", () => {
  it("returns undefined when OPENAI_API_KEY is missing", () => {
    expect(createOpenAiProvider(undefined)).toBeUndefined();
    expect(createOpenAiProvider("   ")).toBeUndefined();
  });

  it("creates a provider with token tracking when API key is provided", () => {
    const tracker = createOpenAiProvider("sk-test-key", "gpt-4o-mini");
    expect(tracker).toBeDefined();
    expect(tracker?.totalTokens).toBe(0);
    expect(typeof tracker?.provider).toBe("function");
  });
});

describe("normalizePrivateKey", () => {
  it("converts escaped newlines into real newlines", () => {
    const raw = "-----BEGIN RSA PRIVATE KEY-----\\nABC\\n-----END RSA PRIVATE KEY-----";
    expect(normalizePrivateKey(raw)).toBe(
      "-----BEGIN RSA PRIVATE KEY-----\nABC\n-----END RSA PRIVATE KEY-----"
    );
  });
});
