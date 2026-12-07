import Link from "next/link";
import { getServerSession } from "next-auth";
import { AlertTriangle, GitPullRequest, ShieldCheck } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const displayName = session?.user?.name ?? "Developer";

  const kpis = [
    { label: "Reviews This Month", value: "0", sub: "Connect a repository to start" },
    { label: "Findings This Month", value: "0", sub: "Static + AI-explained" },
    { label: "Error Findings", value: "0", sub: "Blocking issues caught" },
    { label: "Active Rules", value: String(MVP_RULES.length), sub: "Deterministic MVP rules" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
            Welcome back, {displayName}
          </h1>
          <p className="text-[14px] leading-[22px] text-muted-foreground">
            Overview of your pull request reviews, active rules, and workspace status.
          </p>
        </div>
        <Link
          href="/rules"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          <ShieldCheck className="h-4 w-4" strokeWidth={1.8} />
          View Rule Catalogue
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-card border border-border p-4 lg:p-6 space-y-2"
          >
            <h6 className="text-[12px] leading-[18px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              {kpi.label}
            </h6>
            <p className="text-[24px] leading-[32px] font-bold text-ink tabular-nums">
              {kpi.value}
            </p>
            <p className="text-[12px] leading-[18px] text-muted-foreground">
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-card border border-border p-6 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-accent" strokeWidth={1.8} />
            <h3 className="text-[16px] font-semibold text-ink">Needs attention</h3>
          </div>
          <p className="text-[14px] text-muted-foreground">
            No GitHub App installation connected yet. Install the app on a test
            repository to start receiving pull request reviews.
          </p>
        </div>

        <div className="rounded-xl bg-card border border-border p-6 space-y-3">
          <div className="flex items-center gap-2">
            <GitPullRequest className="h-4 w-4 text-primary" strokeWidth={1.8} />
            <h3 className="text-[16px] font-semibold text-ink">Recent reviews</h3>
          </div>
          <p className="text-[14px] text-muted-foreground">
            No pull request reviews yet. Open a PR once connected to see grouped
            findings here.
          </p>
        </div>
      </div>
    </div>
  );
}
