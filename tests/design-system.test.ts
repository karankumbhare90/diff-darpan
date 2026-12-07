import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const globalsCss = fs.readFileSync(
  path.join(process.cwd(), "src/app/globals.css"),
  "utf8"
);

describe("DiffDarpan Design System (globals.css)", () => {
  it("defines all Deep Teal & semantic color tokens", () => {
    const requiredColors = [
      "--primary: #0F766E;",
      "--primary-hover: #0D5C56;",
      "--accent-bg: #E6F4F1;",
      "--amber-accent: #D97706;",
      "--ink: #0B1F1D;",
      "--foreground: #1E2E2C;",
      "--muted: #5F6F6D;",
      "--faint: #94A8A4;",
      "--background: #F5F8F7;",
      "--card: #FFFFFF;",
      "--border: #DDE7E4;",
      "--border-strong: #B8C6C2;",
      "--success: #047857;",
      "--warning: #B45309;",
      "--destructive: #B91C1C;",
      "--info: #0E7490;",
      "--neutral: #475569;",
    ];

    for (const token of requiredColors) {
      expect(globalsCss).toContain(token);
    }
  });

  it("defines the 7-step spacing scale without overriding Tailwind max-w-* tokens", () => {
    const requiredSpacing = [
      "--space-xs: 4px;",
      "--space-sm: 8px;",
      "--space-md: 12px;",
      "--space-lg: 16px;",
      "--space-xl: 24px;",
      "--space-2xl: 32px;",
      "--space-3xl: 48px;",
    ];

    for (const token of requiredSpacing) {
      expect(globalsCss).toContain(token);
    }
    expect(globalsCss).not.toContain("--spacing-2xl:");
    expect(globalsCss).not.toContain("--spacing-3xl:");
  });

  it("defines the shape radius, motion, and 4K breakpoint tokens", () => {
    expect(globalsCss).toContain("--radius-sm: 4px;");
    expect(globalsCss).toContain("--radius: 8px;");
    expect(globalsCss).toContain("--radius-md: 12px;");
    expect(globalsCss).toContain("--radius-full: 9999px;");
    expect(globalsCss).toContain("--duration-state-change: 150ms;");
    expect(globalsCss).toContain("--duration-surface-enter: 200ms;");
    expect(globalsCss).toContain("--breakpoint-3xl: 1920px;");
    expect(globalsCss).toContain("--breakpoint-4k: 2560px;");
  });

  it("does not include dark mode or indigo/purple tokens", () => {
    expect(globalsCss).not.toContain("prefers-color-scheme: dark");
    expect(globalsCss.toLowerCase()).not.toContain("indigo");
  });
});
