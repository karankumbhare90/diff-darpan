import { BarChart3 } from "lucide-react";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
          Analytics
        </h1>
        <p className="text-[14px] leading-[22px] text-muted-foreground">
          Track findings by rule, category, severity over time, and dismissal rates for your workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {[
          {
            title: "Findings by Rule",
            summary: `${MVP_RULES.length} deterministic MVP rules active. No findings recorded yet.`,
          },
          {
            title: "Findings by Category",
            summary: "Hooks, effects, accessibility, security, TypeScript, and style breakdowns appear after your first review.",
          },
          {
            title: "Findings by Severity Over Time",
            summary: "Error, Warning, and Suggestion trends will populate as pull requests are reviewed.",
          },
          {
            title: "Dismissal Rate by Rule",
            summary: "Identify noisy rules so you can disable them per repository.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl bg-card border border-border p-6 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-semibold text-ink">{card.title}</h3>
              <BarChart3 className="h-4 w-4 text-primary" strokeWidth={1.8} />
            </div>
            <p className="text-[14px] leading-[22px] text-muted-foreground">
              {card.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
