import { Suspense } from "react";
import { BarChart3 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";

async function AnalyticsContent() {
  let totalReviews = 0;
  let totalFindings = 0;
  let errorCount = 0;
  let warningCount = 0;
  let suggestionCount = 0;

  try {
    const [reviews, findings] = await Promise.all([
      prisma.review.count(),
      prisma.finding.findMany({ select: { severity: true } }),
    ]);
    totalReviews = reviews;
    totalFindings = findings.length;
    errorCount = findings.filter((f) => f.severity === "error").length;
    warningCount = findings.filter((f) => f.severity === "warning").length;
    suggestionCount = findings.filter((f) => f.severity === "suggestion").length;
  } catch {
    // Fallback to zero counts when DB is not yet migrated/seeded
  }

  const cards = [
    {
      title: "Findings by Rule",
      metric: `${MVP_RULES.length} rules`,
      summary:
        totalFindings === 0
          ? `All ${MVP_RULES.length} deterministic MVP rules are active. Findings per rule will appear after your first PR review.`
          : `${totalFindings} total findings recorded across active rules.`,
    },
    {
      title: "Findings by Category",
      metric: "6 categories",
      summary:
        "Hooks, effects, accessibility, security, TypeScript, and style distributions update automatically on each review.",
    },
    {
      title: "Findings by Severity Over Time",
      metric: `${errorCount}E · ${warningCount}W · ${suggestionCount}S`,
      summary:
        totalFindings === 0
          ? "No severity trends recorded yet."
          : `${errorCount} errors, ${warningCount} warnings, and ${suggestionCount} suggestions across ${totalReviews} reviews.`,
    },
    {
      title: "Dismissal Rate by Rule",
      metric: "0%",
      summary:
        "Track which rules are dismissed most often so you can disable noisy rules per repository.",
    },
    {
      title: "Reviews per Repository",
      metric: `${totalReviews} reviews`,
      summary:
        totalReviews === 0
          ? "Connect a repository and open a pull request to start tracking review volume."
          : `${totalReviews} pull request reviews completed across your workspace.`,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
          Analytics
        </h1>
        <p className="text-[14px] leading-[22px] text-muted-foreground">
          Workspace-scoped trends for findings, severity, dismissals, and repository activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {cards.map((card, idx) => (
          <div
            key={card.title}
            className={`rounded-xl bg-card border border-border p-6 space-y-3 ${
              idx === cards.length - 1 ? "md:col-span-2" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[16px] font-semibold text-ink">{card.title}</h3>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary tabular-nums">
                <BarChart3 className="h-4 w-4" strokeWidth={1.8} />
                {card.metric}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-background border border-border overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: totalFindings > 0 ? "45%" : "0%" }}
              />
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

export default function AnalyticsPage() {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-36 rounded-xl bg-card border border-border" />
          ))}
        </div>
      }
    >
      <AnalyticsContent />
    </Suspense>
  );
}
