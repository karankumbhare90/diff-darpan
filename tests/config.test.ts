import { describe, expect, it } from "vitest";
import { getSiteConfig } from "../src/lib/config";

describe("getSiteConfig", () => {
  it("returns default values when env vars are unset", () => {
    const config = getSiteConfig({});

    expect(config.siteName).toBe("DiffDarpan");
    expect(config.appUrl).toBe("http://localhost:3000");
    expect(config.review.maxFiles).toBe(50);
    expect(config.review.maxChangedLines).toBe(2000);
    expect(config.ai.maxTokensPerReview).toBe(8000);
  });

  it("reads custom site name and limits from env", () => {
    const config = getSiteConfig({
      NEXT_PUBLIC_SITE_NAME: "CustomDarpan",
      NEXT_PUBLIC_APP_URL: "https://review.example.com",
      REVIEW_MAX_FILES: "25",
      REVIEW_MAX_CHANGED_LINES: "1000",
      AI_MAX_TOKENS_PER_REVIEW: "4000",
    });

    expect(config.siteName).toBe("CustomDarpan");
    expect(config.appUrl).toBe("https://review.example.com");
    expect(config.review.maxFiles).toBe(25);
    expect(config.review.maxChangedLines).toBe(1000);
    expect(config.ai.maxTokensPerReview).toBe(4000);
  });

  it("falls back to defaults for invalid numeric env values", () => {
    const config = getSiteConfig({
      NEXT_PUBLIC_SITE_NAME: "   ",
      REVIEW_MAX_FILES: "-5",
      REVIEW_MAX_CHANGED_LINES: "abc",
      AI_MAX_TOKENS_PER_REVIEW: "0",
    });

    expect(config.siteName).toBe("DiffDarpan");
    expect(config.review.maxFiles).toBe(50);
    expect(config.review.maxChangedLines).toBe(2000);
    expect(config.ai.maxTokensPerReview).toBe(8000);
  });
});
