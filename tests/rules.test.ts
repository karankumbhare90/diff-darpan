import { describe, expect, it } from "vitest";
import { runStaticReview } from "../src/lib/review/engine";

describe("MVP static rules", () => {
  it("reports findings only on changed lines and ignores unchanged legacy code", () => {
    const content = [
      "const legacy: any = 1;", // line 1 (unchanged)
      "export function Card() {", // line 2
      "  console.log('debug');", // line 3 (added)
      "  return <img src='/a.png' />;", // line 4 (added)
      "}",
    ].join("\n");

    const findings = runStaticReview([
      {
        filePath: "src/Card.tsx",
        content,
        addedLines: new Set([3, 4]),
      },
    ]);

    expect(findings.map((f) => f.ruleId)).toEqual([
      "a11y/img-alt",
      "react/no-console-in-component",
    ]);
    expect(findings.some((f) => f.line === 1)).toBe(false);
  });

  it("catches dangerouslySetInnerHTML and target=_blank without rel", () => {
    const content = [
      "<div dangerouslySetInnerHTML={{ __html: html }} />",
      '<a href="https://example.com" target="_blank">Link</a>',
    ].join("\n");

    const findings = runStaticReview([
      {
        filePath: "src/Unsafe.tsx",
        content,
        addedLines: new Set([1, 2]),
      },
    ]);

    expect(findings.map((f) => f.ruleId)).toEqual([
      "security/no-dangerously-set-inner-html",
      "security/no-target-blank-without-rel",
    ]);
  });

  it("produces no findings for clean code", () => {
    const content = [
      '<img src="/a.png" alt="User avatar" />',
      '<a href="https://example.com" target="_blank" rel="noreferrer">Link</a>',
    ].join("\n");

    const findings = runStaticReview([
      {
        filePath: "src/Clean.tsx",
        content,
        addedLines: new Set([1, 2]),
      },
    ]);

    expect(findings).toHaveLength(0);
  });
});
