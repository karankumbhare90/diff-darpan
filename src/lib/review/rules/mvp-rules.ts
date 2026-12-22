import type { Finding, RuleContext, RuleDefinition } from "../types";

function scanAddedLines(
  ctx: RuleContext,
  rule: Omit<RuleDefinition, "run">,
  predicate: (lineText: string) => boolean,
  message: string
): Finding[] {
  const findings: Finding[] = [];
  const lines = ctx.content.split(/\r?\n/);

  for (const lineNum of ctx.addedLines) {
    const text = lines[lineNum - 1];
    if (text === undefined) continue;
    if (predicate(text)) {
      findings.push({
        ruleId: rule.id,
        category: rule.category,
        severity: rule.defaultSeverity,
        source: "static",
        filePath: ctx.filePath,
        line: lineNum,
        message,
        reason: "Changed line matches static rule",
      });
    }
  }

  return findings;
}

export const noDangerouslySetInnerHtmlRule: RuleDefinition = {
  id: "security/no-dangerously-set-inner-html",
  category: "security",
  defaultSeverity: "error",
  description:
    "Avoid dangerouslySetInnerHTML with unsanitized values to prevent XSS vulnerabilities.",
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) => line.includes("dangerouslySetInnerHTML"),
      "Avoid dangerouslySetInnerHTML; sanitize HTML or render JSX directly."
    );
  },
};

export const noTargetBlankWithoutRelRule: RuleDefinition = {
  id: "security/no-target-blank-without-rel",
  category: "security",
  defaultSeverity: "warning",
  description:
    'Links with target="_blank" should include rel="noreferrer" or rel="noopener noreferrer".',
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) =>
        /target=["']_blank["']/.test(line) &&
        !/rel=["'][^"']*(noreferrer|noopener)[^"']*["']/.test(line),
      'Add rel="noreferrer" when using target="_blank".'
    );
  },
};

export const imgAltRule: RuleDefinition = {
  id: "a11y/img-alt",
  category: "a11y",
  defaultSeverity: "warning",
  description: "Every <img> or <Image> element must have an alt attribute.",
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) => /<(img|Image)\b/.test(line) && !/\balt\s*=/.test(line),
      "Add a descriptive alt attribute to <img> / <Image>."
    );
  },
};

export const noExplicitAnyRule: RuleDefinition = {
  id: "ts/no-explicit-any",
  category: "typescript",
  defaultSeverity: "warning",
  description: "Avoid explicit `any` or `as any` in changed TypeScript code.",
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) => /(:\s*any\b|\bas\s+any\b|<any>)/.test(line),
      "Replace explicit `any` with a specific type or `unknown`."
    );
  },
};

export const noConsoleInComponentRule: RuleDefinition = {
  id: "react/no-console-in-component",
  category: "style",
  defaultSeverity: "suggestion",
  description: "Remove debug console.log statements from component code.",
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) => /\bconsole\.log\s*\(/.test(line),
      "Remove debug console.log before merging."
    );
  },
};

export const conditionalHookRule: RuleDefinition = {
  id: "react-hooks/conditional-hook",
  category: "hooks",
  defaultSeverity: "error",
  description: "Hooks must be called at the top level, never inside conditions or loops.",
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) => /\bif\s*\(.*\)\s*\{?\s*use[A-Z]/.test(line),
      "Move Hook call outside conditional statement."
    );
  },
};

export const noMissingKeyRule: RuleDefinition = {
  id: "react/no-missing-key",
  category: "lists",
  defaultSeverity: "warning",
  description: "Elements rendered inside .map() must include a stable key prop.",
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) => /\.map\s*\(.*=>\s*<[A-Za-z][^>]*>/.test(line) && !/\bkey\s*=/.test(line),
      "Add a unique `key` prop to list items rendered with `.map()`."
    );
  },
};

export const noFetchWithoutCleanupRule: RuleDefinition = {
  id: "react/no-fetch-in-effect-without-cleanup",
  category: "effects",
  defaultSeverity: "warning",
  description: "Fetch calls inside useEffect should use AbortController or an ignore flag.",
  run(ctx) {
    return scanAddedLines(
      ctx,
      this,
      (line) => /\buseEffect\s*\(.*\bfetch\s*\(/.test(line) && !/AbortController|signal/.test(line),
      "Add an AbortController or cleanup flag to prevent stale responses."
    );
  },
};

export const MVP_RULES: RuleDefinition[] = [
  noDangerouslySetInnerHtmlRule,
  noTargetBlankWithoutRelRule,
  imgAltRule,
  noExplicitAnyRule,
  noConsoleInComponentRule,
  conditionalHookRule,
  noMissingKeyRule,
  noFetchWithoutCleanupRule,
];
