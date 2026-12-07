import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const homePageSource = fs.readFileSync(
  path.join(process.cwd(), "src/app/page.tsx"),
  "utf8"
);

describe("HomePage (src/app/page.tsx)", () => {
  it("uses siteConfig instead of hardcoding the brand name", () => {
    expect(homePageSource).toContain("siteConfig.siteName");
    expect(homePageSource).toContain("siteConfig.siteTagline");
    expect(homePageSource).not.toContain("DiffDarpan");
  });

  it("includes all core landing sections and responsive breakpoints", () => {
    expect(homePageSource).toContain("Install on GitHub");
    expect(homePageSource).toContain("See a Sample Review");
    expect(homePageSource).toContain("Sample review");
    expect(homePageSource).toContain("Static first. AI second.");
    expect(homePageSource).toContain("Review your next PR in minutes.");
    expect(homePageSource).toContain("sm:hidden");
    expect(homePageSource).toContain("lg:grid-cols-12");
  });
});
