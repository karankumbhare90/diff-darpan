export type Severity = "error" | "warning" | "suggestion";

export type Category =
  | "hooks"
  | "effects"
  | "renders"
  | "lists"
  | "a11y"
  | "security"
  | "typescript"
  | "style";

export type FindingSource = "static" | "eslint" | "ai";

export type CheckConclusion = "success" | "neutral" | "failure";

export type BlockOnSetting = "error" | "warning" | "never";

export interface Finding {
  ruleId: string;
  category: Category;
  severity: Severity;
  source: FindingSource;
  filePath: string;
  line: number;
  endLine?: number;
  message: string;
  reason?: string;
}

export interface RuleContext {
  filePath: string;
  content: string;
  addedLines: Set<number>;
}

export interface RuleDefinition {
  id: string;
  category: Category;
  defaultSeverity: Severity;
  description: string;
  run: (ctx: RuleContext) => Finding[];
}
