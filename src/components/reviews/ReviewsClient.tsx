"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, GitPullRequest, MinusCircle } from "lucide-react";

export interface ReviewRow {
  id: string;
  prNumber: number;
  prTitle: string;
  repository: string;
  author: string;
  status: string;
  filesReviewed: number;
  errors: number;
  warnings: number;
  suggestions: number;
  checkConclusion: string | null;
  createdAt: string;
}

function StatusBadge({ status }: { status: string }) {
  if (status === "completed") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
        Completed
      </span>
    );
  }
  if (status === "failed") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Failed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neutral-bg text-neutral border border-border text-[12px] font-medium capitalize">
      <MinusCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
      {status}
    </span>
  );
}

function CheckBadge({ conclusion }: { conclusion: string | null }) {
  if (conclusion === "failure") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Blocked
      </span>
    );
  }
  if (conclusion === "success") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
        Passed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neutral-bg text-neutral border border-border text-[12px] font-medium">
      <MinusCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
      Neutral
    </span>
  );
}

export function ReviewsClient({
  reviews,
  nowMs,
  availableRepositories = [],
  availableAuthors = [],
}: {
  reviews: ReviewRow[];
  nowMs: number;
  availableRepositories?: string[];
  availableAuthors?: string[];
}) {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const [repoFilter, setRepoFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [authorFilter, setAuthorFilter] = useState("all");
  const [dateRange, setDateRange] = useState("30d");

  const repositories = useMemo(
    () =>
      Array.from(
        new Set([...availableRepositories, ...reviews.map((r) => r.repository)])
      ).sort(),
    [availableRepositories, reviews]
  );
  const authors = useMemo(
    () =>
      Array.from(
        new Set([...availableAuthors, ...reviews.map((r) => r.author)])
      ).sort(),
    [availableAuthors, reviews]
  );

  const filtered = useMemo(() => {
    const cutoffMs =
      dateRange === "7d"
        ? 7 * 86_400_000
        : dateRange === "30d"
          ? 30 * 86_400_000
          : null;

    return reviews.filter((r) => {
      if (repoFilter !== "all" && r.repository !== repoFilter) return false;
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (authorFilter !== "all" && r.author !== authorFilter) return false;
      if (cutoffMs !== null && nowMs - new Date(r.createdAt).getTime() > cutoffMs) {
        return false;
      }
      if (
        q &&
        !r.prTitle.toLowerCase().includes(q) &&
        !r.repository.toLowerCase().includes(q) &&
        !r.author.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [reviews, repoFilter, statusFilter, authorFilter, dateRange, nowMs, q]);

  const clearFilters = () => {
    setRepoFilter("all");
    setStatusFilter("all");
    setAuthorFilter("all");
    setDateRange("30d");
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <section className="rounded-xl bg-card border border-border p-4 md:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
          <label className="flex flex-col">
            <span className="text-[12px] font-medium text-muted-foreground mb-1.5">
              Repository
            </span>
            <select
              value={repoFilter}
              onChange={(e) => setRepoFilter(e.target.value)}
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="all">All repositories</option>
              {repositories.map((repo) => (
                <option key={repo} value={repo}>
                  {repo}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col">
            <span className="text-[12px] font-medium text-muted-foreground mb-1.5">
              Status
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="all">All statuses</option>
              <option value="completed">Completed</option>
              <option value="skipped">Skipped</option>
              <option value="failed">Failed</option>
            </select>
          </label>

          <label className="flex flex-col">
            <span className="text-[12px] font-medium text-muted-foreground mb-1.5">
              Author
            </span>
            <select
              value={authorFilter}
              onChange={(e) => setAuthorFilter(e.target.value)}
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="all">All authors</option>
              {authors.map((author) => (
                <option key={author} value={author}>
                  @{author}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col">
            <span className="text-[12px] font-medium text-muted-foreground mb-1.5">
              Date range
            </span>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="30d">Last 30 days</option>
              <option value="7d">Last 7 days</option>
              <option value="all">All time</option>
            </select>
          </label>

          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink hover:bg-background transition-colors"
          >
            Clear filters
          </button>
        </div>
      </section>

      {/* Reviews Table Card */}
      <section className="rounded-xl bg-card border border-border overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <GitPullRequest className="h-8 w-8 text-muted-foreground mx-auto" strokeWidth={1.8} />
            <div className="space-y-1">
              <h3 className="text-[18px] font-semibold text-ink">
                {reviews.length === 0 ? "No reviews yet" : "No reviews match your filters"}
              </h3>
              <p className="text-[14px] text-muted-foreground max-w-md mx-auto">
                {reviews.length === 0
                  ? "Connect a repository and open a pull request to see automated React, TypeScript, and accessibility reviews here."
                  : "Try adjusting or clearing your filters to see all reviews."}
              </p>
            </div>
            <div>
              {reviews.length === 0 ? (
                <Link
                  href="/repositories"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
                >
                  Go to Repositories
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink hover:bg-background transition-colors"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="hidden sm:block">
              <table className="w-full border-collapse text-left">
                <thead className="bg-background border-b border-border">
                  <tr className="h-10">
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                      PR
                    </th>
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                      Repository
                    </th>
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                      Author
                    </th>
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right hidden lg:table-cell">
                      Files
                    </th>
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden lg:table-cell">
                      Findings
                    </th>
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                      Check
                    </th>
                    <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right hidden md:table-cell">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((row) => (
                    <tr key={row.id} className="h-14 hover:bg-background transition-colors">
                      <td className="px-4 text-[13px] font-medium text-primary">
                        PR #{row.prNumber} {row.prTitle}
                      </td>
                      <td className="px-4 font-mono text-[13px] text-foreground">
                        {row.repository}
                      </td>
                      <td className="px-4 font-mono text-[13px] text-muted-foreground hidden md:table-cell">
                        @{row.author}
                      </td>
                      <td className="px-4">
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="px-4 text-[13px] text-ink text-right tabular-nums hidden lg:table-cell">
                        {row.filesReviewed}
                      </td>
                      <td className="px-4 text-[12px] font-mono text-muted-foreground tabular-nums hidden lg:table-cell">
                        {row.errors}E · {row.warnings}W · {row.suggestions}S
                      </td>
                      <td className="px-4">
                        <CheckBadge conclusion={row.checkConclusion} />
                      </td>
                      <td className="px-4 text-[13px] text-muted-foreground text-right tabular-nums hidden md:table-cell">
                        {new Date(row.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="sm:hidden divide-y divide-border">
              {filtered.map((row) => (
                <div key={row.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[13px] font-medium text-primary">
                      PR #{row.prNumber} {row.prTitle}
                    </p>
                    <StatusBadge status={row.status} />
                  </div>
                  <p className="font-mono text-[12px] text-muted-foreground">
                    {row.repository} · @{row.author}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-4 py-3 text-[13px] text-muted-foreground">
          <span className="tabular-nums">
            Showing {filtered.length} of {reviews.length} reviews
          </span>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-8 items-center rounded-lg border border-border px-3 text-muted-foreground opacity-50">
              Previous
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-semibold tabular-nums">
              1
            </span>
            <span className="inline-flex h-8 items-center rounded-lg border border-border px-3 text-muted-foreground opacity-50">
              Next
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
