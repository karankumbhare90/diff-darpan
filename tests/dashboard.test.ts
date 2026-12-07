import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const appShellSource = fs.readFileSync(
  path.join(process.cwd(), "src/components/layout/AppShell.tsx"),
  "utf8"
);
const dashboardLayoutSource = fs.readFileSync(
  path.join(process.cwd(), "src/app/(dashboard)/layout.tsx"),
  "utf8"
);
const dashboardPageSource = fs.readFileSync(
  path.join(process.cwd(), "src/app/(dashboard)/dashboard/page.tsx"),
  "utf8"
);

describe("Dashboard dynamic binding & auth protection", () => {
  it("protects dashboard layout with getServerSession", () => {
    expect(dashboardLayoutSource).toContain("getServerSession(authOptions)");
    expect(dashboardLayoutSource).toContain('redirect("/sign-in?callbackUrl=/dashboard")');
  });

  it("binds user session and signOut in AppShell", () => {
    expect(appShellSource).toContain("useSession()");
    expect(appShellSource).toContain("signOut(");
  });

  it("binds dynamic user name and MVP_RULES count on DashboardPage", () => {
    expect(dashboardPageSource).toContain("getServerSession(authOptions)");
    expect(dashboardPageSource).toContain("MVP_RULES.length");
  });
});
