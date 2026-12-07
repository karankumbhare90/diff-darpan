export interface SiteConfig {
  siteName: string;
  siteTagline: string;
  siteDescription: string;
  appUrl: string;
  review: {
    maxFiles: number;
    maxChangedLines: number;
  };
  ai: {
    maxTokensPerReview: number;
  };
}

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getSiteConfig(
  env: Record<string, string | undefined> = process.env
): SiteConfig {
  const siteName = env.NEXT_PUBLIC_SITE_NAME?.trim() || "DiffDarpan";

  return {
    siteName,
    siteTagline: "Catch React bugs before a human reviewer has to.",
    siteDescription:
      "AI code review for React, TypeScript, and JavaScript pull requests. Static analysis first, AI second.",
    appUrl: env.NEXT_PUBLIC_APP_URL?.trim() || "http://localhost:3000",
    review: {
      maxFiles: parsePositiveInt(env.REVIEW_MAX_FILES, 50),
      maxChangedLines: parsePositiveInt(env.REVIEW_MAX_CHANGED_LINES, 2000),
    },
    ai: {
      maxTokensPerReview: parsePositiveInt(env.AI_MAX_TOKENS_PER_REVIEW, 8000),
    },
  };
}

export const siteConfig = getSiteConfig();
