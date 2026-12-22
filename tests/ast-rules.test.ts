import { describe, expect, it } from "vitest";
import { runStaticReview } from "../src/lib/review/engine";

describe("Extended React/Hooks rules", () => {
  it("catches conditional hooks and missing list keys", () => {
    const content = [
      "if (ready) { useEffect(() => {}, []); }",
      "items.map((item) => <li>{item}</li>);",
    ].join("\n");

    const findings = runStaticReview([
      {
        filePath: "src/List.tsx",
        content,
        addedLines: new Set([1, 2]),
      },
    ]);

    expect(findings.map((f) => f.ruleId)).toEqual([
      "react-hooks/conditional-hook",
      "react/no-missing-key",
    ]);
  });
});
