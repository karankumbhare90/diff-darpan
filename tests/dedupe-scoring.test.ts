import { describe, expect, it } from "vitest";
import { deduplicateAndSortFindings } from "../src/lib/review/dedupe";
import { computeCheckConclusion } from "../src/lib/review/scoring";
import type { Finding } from "../src/lib/review/types";

describe("deduplicateAndSortFindings", () => {
  it("keeps the higher severity when the same rule and line are reported twice", () => {
    const findings: Finding[] = [
      {
        ruleId: "ts/no-explicit-any",
        category: "typescript",
        severity: "warning",
        source: "eslint",
        filePath: "src/a.ts",
        line: 10,
        message: "Avoid any",
      },
      {
        ruleId: "ts/no-explicit-any",
        category: "typescript",
        severity: "error",
        source: "static",
        filePath: "src/a.ts",
        line: 10,
        message: "Avoid any",
      },
    ];

    const result = deduplicateAndSortFindings(findings);
    expect(result).toHaveLength(1);
    expect(result[0].severity).toBe("error");
  });

  it("sorts by severity (error > warning > suggestion), then file, then line", () => {
    const findings: Finding[] = [
      {
        ruleId: "react/no-console-in-component",
        category: "style",
        severity: "suggestion",
        source: "static",
        filePath: "src/a.tsx",
        line: 5,
        message: "Remove console.log",
      },
      {
        ruleId: "security/no-dangerously-set-inner-html",
        category: "security",
        severity: "error",
        source: "static",
        filePath: "src/b.tsx",
        line: 20,
        message: "Avoid dangerouslySetInnerHTML",
      },
    ];

    const sorted = deduplicateAndSortFindings(findings);
    expect(sorted[0].severity).toBe("error");
    expect(sorted[1].severity).toBe("suggestion");
  });
});

describe("computeCheckConclusion", () => {
  const warningFinding: Finding = {
    ruleId: "ts/no-explicit-any",
    category: "typescript",
    severity: "warning",
    source: "static",
    filePath: "src/a.ts",
    line: 1,
    message: "Avoid any",
  };

  it("respects blockOn settings", () => {
    expect(computeCheckConclusion([warningFinding], "error")).toBe("success");
    expect(computeCheckConclusion([warningFinding], "warning")).toBe("failure");
    expect(computeCheckConclusion([warningFinding], "never")).toBe("success");
  });
});
