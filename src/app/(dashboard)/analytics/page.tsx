import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { BarChart3, FolderGit2, GitPullRequest, ShieldCheck } from "lucide-react";
import {
  GitHubActivityCard,
  type ContributionDay,
} from "@/components/analytics/GitHubActivityCard";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";

interface ContributionCalendar {
  totalContributions: number;
  weeks: Array<{ contributionDays: ContributionDay[] }>;
}

async function AnalyticsContent() {
  const session = await getServerSession(authOptions);
  const accessToken = (session as { accessToken?: string } | null)?.accessToken;

  let repoCount = 0;
  let openPrCount = 0;
  const languageCounts = new Map<string, number>();
  let calendar: ContributionCalendar | null = null;

  if (accessToken) {
    try {
      const [reposRes, prsRes, gqlRes] = await Promise.all([
        fetch("https://api.github.com/user/repos?sort=updated&per_page=50", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/vnd.github+json",
          },
          next: { revalidate: 60 },
        }),
        fetch("https://api.github.com/search/issues?q=is:pr+is:open+author:@me&per_page=20", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/vnd.github+json",
          },
          next: { revalidate: 30 },
        }),
        fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
            "User-Agent": "DiffDarpan",
          },
          body: JSON.stringify({
            query: `query { viewer { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }`,
          }),
          cache: "no-store",
        }),
      ]);

      if (reposRes.ok) {
        const repos = (await reposRes.json()) as Array<{
          language: string | null;
          updated_at?: string;
        }>;
        repoCount = repos.length;
        for (const r of repos) {
          const lang = r.language ?? "Other";
          languageCounts.set(lang, (languageCounts.get(lang) ?? 0) + 1);
        }
        if (!calendar && repos.length > 0) {
          const countsByDay = new Map<string, number>();
          for (const r of repos) {
            if (r.updated_at) {
              const day = r.updated_at.slice(0, 10);
              countsByDay.set(day, (countsByDay.get(day) ?? 0) + 1);
            }
          }
          const weeks: Array<{ contributionDays: ContributionDay[] }> = [];
          const today = new Date();
          for (let w = 25; w >= 0; w--) {
            const days: ContributionDay[] = [];
            for (let d = 6; d >= 0; d--) {
              const dt = new Date(today);
              dt.setDate(today.getDate() - (w * 7 + d));
              const key = dt.toISOString().slice(0, 10);
              days.push({
                date: key,
                contributionCount: countsByDay.get(key) ?? 0,
              });
            }
            weeks.push({ contributionDays: days });
          }
          calendar = { totalContributions: repos.length, weeks };
        }
      }
      if (prsRes.ok) {
        const prData = (await prsRes.json()) as { total_count?: number };
        openPrCount = prData.total_count ?? 0;
      }
      if (gqlRes.ok) {
        const gqlData = (await gqlRes.json()) as {
          data?: {
            viewer?: {
              contributionsCollection?: {
                contributionCalendar?: ContributionCalendar;
              };
            };
          };
        };
        calendar =
          gqlData.data?.viewer?.contributionsCollection?.contributionCalendar ??
          null;
      }

      // Fallback to REST Events API if GraphQL contributionCalendar is unavailable
      if (!calendar) {
        const userRes = await fetch("https://api.github.com/user", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/vnd.github+json",
            "User-Agent": "DiffDarpan",
          },
          next: { revalidate: 300 },
        });
        if (userRes.ok) {
          const userData = (await userRes.json()) as { login?: string };
          if (userData.login) {
            const eventsRes = await fetch(
              `https://api.github.com/users/${userData.login}/events?per_page=100`,
              {
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                  Accept: "application/vnd.github+json",
                  "User-Agent": "DiffDarpan",
                },
                next: { revalidate: 300 },
              }
            );
            if (eventsRes.ok) {
              const events = (await eventsRes.json()) as Array<{
                created_at: string;
              }>;
              const countsByDay = new Map<string, number>();
              for (const ev of events) {
                const day = ev.created_at.slice(0, 10);
                countsByDay.set(day, (countsByDay.get(day) ?? 0) + 1);
              }
              const weeks: Array<{ contributionDays: ContributionDay[] }> = [];
              const today = new Date();
              for (let w = 25; w >= 0; w--) {
                const days: ContributionDay[] = [];
                for (let d = 6; d >= 0; d--) {
                  const dt = new Date(today);
                  dt.setDate(today.getDate() - (w * 7 + d));
                  const key = dt.toISOString().slice(0, 10);
                  days.push({
                    date: key,
                    contributionCount: countsByDay.get(key) ?? 0,
                  });
                }
                weeks.push({ contributionDays: days });
              }
              calendar = {
                totalContributions: events.length,
                weeks,
              };
            }
          }
        }
      }
    } catch {
      // Ignore GitHub API errors
    }
  }

  let totalReviews = 0;
  let errorCount = 0;
  let warningCount = 0;
  let suggestionCount = 0;
  let dismissedCount = 0;
  let fixedCount = 0;
  let medianFixHours = 0;
  const ruleCounts = new Map<string, number>();

  try {
    const [reviews, findings] = await Promise.all([
      prisma.review.findMany({
        select: { createdAt: true, completedAt: true },
      }),
      prisma.finding.findMany({
        select: {
          severity: true,
          status: true,
          ruleId: true,
        },
      }),
    ]);
    totalReviews = reviews.length;
    errorCount = findings.filter((f) => f.severity === "error").length;
    warningCount = findings.filter((f) => f.severity === "warning").length;
    suggestionCount = findings.filter((f) => f.severity === "suggestion").length;
    dismissedCount = findings.filter((f) => f.status === "dismissed").length;

    const fixedFindings = findings.filter(
      (f) => f.status === "fixed" || f.status === "resolved"
    );
    fixedCount = fixedFindings.length;
    const completedReviews = reviews.filter((r) => r.completedAt);
    if (completedReviews.length > 0) {
      const durations = completedReviews
        .map((r) =>
          Math.max(
            0,
            ((r.completedAt?.getTime() ?? r.createdAt.getTime()) -
              r.createdAt.getTime()) /
              3_600_000
          )
        )
        .sort((a, b) => a - b);
      const mid = Math.floor(durations.length / 2);
      medianFixHours = Math.round(durations[mid] * 10) / 10;
    }

    for (const f of findings) {
      ruleCounts.set(f.ruleId, (ruleCounts.get(f.ruleId) ?? 0) + 1);
    }
  } catch {
    // Fallback to zero counts when DB has no rows
  }

  const totalFindings = errorCount + warningCount + suggestionCount;
  const dismissalRate =
    totalFindings > 0 ? Math.round((dismissedCount / totalFindings) * 100) : 0;
  const fixAcceptanceRate =
    totalFindings > 0 ? Math.round((fixedCount / totalFindings) * 100) : 0;
  const repeatRules = Array.from(ruleCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const topLanguages = Array.from(languageCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const categoryCounts = new Map<string, number>();
  for (const rule of MVP_RULES) {
    categoryCounts.set(rule.category, (categoryCounts.get(rule.category) ?? 0) + 1);
  }
  const ruleCategories = Array.from(categoryCounts.entries()).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
          Analytics
        </h1>
        <p className="text-[14px] leading-[22px] text-muted-foreground">
          Live workspace metrics across your GitHub repositories, open PRs, rules, and findings.
        </p>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-card border border-border p-4 lg:p-6 space-y-1">
          <div className="flex items-center justify-between">
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Repositories
            </h6>
            <FolderGit2 className="h-4 w-4 text-primary" strokeWidth={1.8} />
          </div>
          <p className="text-[24px] font-bold text-ink tabular-nums">{repoCount}</p>
          <p className="text-[12px] text-muted-foreground">Synced from GitHub</p>
        </div>

        <div className="rounded-xl bg-card border border-border p-4 lg:p-6 space-y-1">
          <div className="flex items-center justify-between">
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Open Pull Requests
            </h6>
            <GitPullRequest className="h-4 w-4 text-primary" strokeWidth={1.8} />
          </div>
          <p className="text-[24px] font-bold text-ink tabular-nums">{openPrCount}</p>
          <p className="text-[12px] text-muted-foreground">Across your repositories</p>
        </div>

        <div className="rounded-xl bg-card border border-border p-4 lg:p-6 space-y-1">
          <div className="flex items-center justify-between">
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Active MVP Rules
            </h6>
            <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={1.8} />
          </div>
          <p className="text-[24px] font-bold text-ink tabular-nums">{MVP_RULES.length}</p>
          <p className="text-[12px] text-muted-foreground">Deterministic static rules</p>
        </div>

        <div className="rounded-xl bg-card border border-border p-4 lg:p-6 space-y-1">
          <div className="flex items-center justify-between">
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Dismissal Rate
            </h6>
            <BarChart3 className="h-4 w-4 text-primary" strokeWidth={1.8} />
          </div>
          <p className="text-[24px] font-bold text-ink tabular-nums">{dismissalRate}%</p>
          <p className="text-[12px] text-muted-foreground">
            {totalReviews} reviews · {totalFindings} findings
          </p>
        </div>
      </div>

      {/* GitHub Contribution Activity (Deep Teal Theme) */}
      <GitHubActivityCard
        weeks={calendar?.weeks ?? null}
        totalContributions={calendar?.totalContributions ?? 0}
      />

      {/* Breakdowns */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-card border border-border p-6 space-y-4">
          <h3 className="text-[16px] font-semibold text-ink">
            Repositories by Language
          </h3>
          {topLanguages.length === 0 ? (
            <p className="text-[14px] text-muted-foreground">
              Connect GitHub to see language distribution across your repositories.
            </p>
          ) : (
            <div className="space-y-3">
              {topLanguages.map(([lang, count]) => {
                const pct = Math.round((count / Math.max(1, repoCount)) * 100);
                return (
                  <div key={lang} className="space-y-1">
                    <div className="flex justify-between text-[13px]">
                      <span className="font-medium text-ink">{lang}</span>
                      <span className="text-muted-foreground tabular-nums">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-background border border-border overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl bg-card border border-border p-6 space-y-4">
          <h3 className="text-[16px] font-semibold text-ink">
            Active Rules by Category
          </h3>
          <div className="space-y-3">
            {ruleCategories.map(([cat, count]) => {
              const pct = Math.round((count / MVP_RULES.length) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="font-medium text-ink capitalize">{cat}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {count} {count === 1 ? "rule" : "rules"}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-background border border-border overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team & Fix Analytics */}
      <div className="rounded-xl bg-card border border-border p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[16px] font-semibold text-ink">
            Team &amp; Fix Analytics
          </h3>
          <span className="text-[12px] text-muted-foreground tabular-nums">
            {fixedCount} fixed of {totalFindings} findings
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-background border border-border p-4 space-y-1">
            <span className="text-[12px] font-medium text-muted-foreground">
              Fix Acceptance Rate
            </span>
            <p className="text-[22px] font-bold text-ink tabular-nums">
              {fixAcceptanceRate}%
            </p>
          </div>
          <div className="rounded-lg bg-background border border-border p-4 space-y-1">
            <span className="text-[12px] font-medium text-muted-foreground">
              Median Time to Fix
            </span>
            <p className="text-[22px] font-bold text-ink tabular-nums">
              {medianFixHours}h
            </p>
          </div>
          <div className="rounded-lg bg-background border border-border p-4 space-y-1">
            <span className="text-[12px] font-medium text-muted-foreground">
              Top Repeat Rule
            </span>
            <p className="text-[14px] font-semibold text-ink truncate">
              {repeatRules[0]?.[0] ?? "No repeat findings yet"}
            </p>
          </div>
        </div>

        {repeatRules.length > 0 ? (
          <div className="space-y-2 pt-2">
            <p className="text-[13px] font-medium text-ink">
              Repeat Findings by Rule
            </p>
            <div className="space-y-2">
              {repeatRules.map(([ruleId, count]) => (
                <div key={ruleId} className="flex items-center justify-between text-[13px]">
                  <code className="text-foreground">{ruleId}</code>
                  <span className="text-muted-foreground tabular-nums">
                    {count} {count === 1 ? "finding" : "findings"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 rounded-xl bg-card border border-border" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="h-56 rounded-xl bg-card border border-border" />
            <div className="h-56 rounded-xl bg-card border border-border" />
          </div>
        </div>
      }
    >
      <AnalyticsContent />
    </Suspense>
  );
}
