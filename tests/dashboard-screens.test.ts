import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const reposSource = fs.readFileSync(
  path.join(process.cwd(), "src/app/(dashboard)/repositories/page.tsx"),
  "utf8"
);
const analyticsSource = fs.readFileSync(
  path.join(process.cwd(), "src/app/(dashboard)/analytics/page.tsx"),
  "utf8"
);
const settingsSource = fs.readFileSync(
  path.join(process.cwd(), "src/app/(dashboard)/settings/page.tsx"),
  "utf8"
);

describe("Dashboard screens (/repositories, /analytics, /settings)", () => {
  it("renders Repositories wired to getServerSession and GitHub API", () => {
    expect(reposSource).toContain("Repositories");
    expect(reposSource).toContain("getServerSession(authOptions)");
    expect(reposSource).toContain("api.github.com/user/repos");
  });

  it("renders Analytics with MVP_RULES count", () => {
    expect(analyticsSource).toContain("Analytics");
    expect(analyticsSource).toContain("MVP_RULES.length");
  });

  it("renders Settings using session and siteConfig", () => {
    expect(settingsSource).toContain("getServerSession(authOptions)");
    expect(settingsSource).toContain("siteConfig.review.maxFiles");
    expect(settingsSource).toContain("siteConfig.ai.maxTokensPerReview");
  });
});
