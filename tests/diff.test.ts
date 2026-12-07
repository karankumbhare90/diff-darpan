import { describe, expect, it } from "vitest";
import { parseUnifiedDiff, shouldReviewFile } from "../src/lib/github/diff";

describe("shouldReviewFile", () => {
  it("accepts .tsx, .jsx, .ts, .js files", () => {
    expect(shouldReviewFile("src/components/Button.tsx").reviewable).toBe(true);
    expect(shouldReviewFile("src/utils/format.ts").reviewable).toBe(true);
    expect(shouldReviewFile("src/App.jsx").reviewable).toBe(true);
    expect(shouldReviewFile("src/index.js").reviewable).toBe(true);
  });

  it("skips lockfiles, node_modules, snapshots, minified, and generated files", () => {
    expect(shouldReviewFile("package-lock.json")).toEqual({
      reviewable: false,
      reason: "lockfile",
    });
    expect(shouldReviewFile("node_modules/react/index.js")).toEqual({
      reviewable: false,
      reason: "build-or-vendor",
    });
    expect(shouldReviewFile("tests/__snapshots__/App.test.tsx.snap")).toEqual({
      reviewable: false,
      reason: "snapshot",
    });
    expect(shouldReviewFile("public/vendor.min.js")).toEqual({
      reviewable: false,
      reason: "minified",
    });
    expect(
      shouldReviewFile("src/generated/types.ts", "// @generated\nexport type A = string;")
    ).toEqual({
      reviewable: false,
      reason: "generated-file",
    });
  });
});

describe("parseUnifiedDiff", () => {
  it("extracts changed files and added line numbers", () => {
    const diff = [
      "diff --git a/src/App.tsx b/src/App.tsx",
      "index 1234567..89abcdef 100644",
      "--- a/src/App.tsx",
      "+++ b/src/App.tsx",
      "@@ -10,2 +10,3 @@ export function App() {",
      "   const a = 1;",
      "+  const b: any = 2;",
      "-  return null;",
      "+  return <div>{b}</div>;",
    ].join("\n");

    const parsed = parseUnifiedDiff(diff);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].filePath).toBe("src/App.tsx");
    expect(Array.from(parsed[0].addedLines)).toEqual([11, 12]);
  });
});
