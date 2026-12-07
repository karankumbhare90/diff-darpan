import { AlertCircle, AlertTriangle, Info } from "lucide-react";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";
import type { Severity } from "@/lib/review/types";

function SeverityBadge({ severity }: { severity: Severity }) {
  if (severity === "error") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Error
      </span>
    );
  }
  if (severity === "warning") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-bg text-warning border border-warning-border text-[12px] font-medium">
        <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Warning
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-info-bg text-info border border-info-border text-[12px] font-medium">
      <Info className="w-3.5 h-3.5" strokeWidth={1.8} />
      Suggestion
    </span>
  );
}

export default function RulesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
          Rule Catalogue
        </h1>
        <p className="text-[14px] leading-[22px] text-muted-foreground">
          Deterministic static rules active in the MVP review engine.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead className="bg-background border-b border-border">
            <tr className="h-10">
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                Rule ID
              </th>
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                Category
              </th>
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                Default Severity
              </th>
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {MVP_RULES.map((rule) => (
              <tr key={rule.id} className="h-12 hover:bg-background transition-colors">
                <td className="px-4 font-mono text-[13px] font-medium text-ink">
                  {rule.id}
                </td>
                <td className="px-4 text-[14px] text-foreground capitalize">
                  {rule.category}
                </td>
                <td className="px-4">
                  <SeverityBadge severity={rule.defaultSeverity} />
                </td>
                <td className="px-4 text-[13px] text-muted-foreground hidden md:table-cell">
                  {rule.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
