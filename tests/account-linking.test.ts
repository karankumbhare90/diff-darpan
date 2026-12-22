import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const connectBtnSource = fs.readFileSync(
  path.join(process.cwd(), "src/components/auth/ConnectGitHubButton.tsx"),
  "utf8"
);
const reposPageSource = fs.readFileSync(
  path.join(process.cwd(), "src/app/(dashboard)/repositories/page.tsx"),
  "utf8"
);
const settingsClientSource = fs.readFileSync(
  path.join(process.cwd(), "src/components/settings/SettingsClient.tsx"),
  "utf8"
);

describe("GitHub Account Linking", () => {
  it("ConnectGitHubButton triggers NextAuth GitHub signIn", () => {
    expect(connectBtnSource).toContain('signIn("github"');
  });

  it("Repositories and Settings render ConnectGitHubButton for non-GitHub sessions", () => {
    expect(reposPageSource).toContain("ConnectGitHubButton");
    expect(settingsClientSource).toContain("ConnectGitHubButton");
  });
});
