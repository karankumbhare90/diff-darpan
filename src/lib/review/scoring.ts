import type { BlockOnSetting, CheckConclusion, Finding } from "./types";

export function computeCheckConclusion(
  findings: Finding[],
  blockOn: BlockOnSetting
): CheckConclusion {
  if (blockOn === "never") {
    return "success";
  }

  const hasError = findings.some((f) => f.severity === "error");
  if (hasError) {
    return "failure";
  }

  if (blockOn === "warning") {
    const hasWarning = findings.some((f) => f.severity === "warning");
    if (hasWarning) {
      return "failure";
    }
  }

  return "success";
}
