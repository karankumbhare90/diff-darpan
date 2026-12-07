import Link from "next/link";
import { GitPullRequest } from "lucide-react";

export default function ReviewsPage() {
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
              defaultValue="all"
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="all">All repositories</option>
            </select>
          </label>

          <label className="flex flex-col">
            <span className="text-[12px] font-medium text-muted-foreground mb-1.5">
              Status
            </span>
            <select
              defaultValue="all"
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
              defaultValue="all"
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="all">All authors</option>
            </select>
          </label>

          <label className="flex flex-col">
            <span className="text-[12px] font-medium text-muted-foreground mb-1.5">
              Date range
            </span>
            <select
              defaultValue="30d"
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="30d">Last 30 days</option>
              <option value="7d">Last 7 days</option>
              <option value="all">All time</option>
            </select>
          </label>

          <Link
            href="/reviews"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink hover:bg-background transition-colors"
          >
            Clear filters
          </Link>
        </div>
      </section>

      {/* Reviews Table Card (Desktop / Tablet) */}
      <section className="rounded-xl bg-card border border-border overflow-hidden">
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
          </table>
        </div>

        {/* Empty State */}
        <div className="p-12 text-center space-y-4">
          <GitPullRequest className="h-8 w-8 text-muted-foreground mx-auto" strokeWidth={1.8} />
          <div className="space-y-1">
            <h3 className="text-[18px] font-semibold text-ink">No reviews yet</h3>
            <p className="text-[14px] text-muted-foreground max-w-md mx-auto">
              Connect a repository and open a pull request to see automated React,
              TypeScript, and accessibility reviews here.
            </p>
          </div>
          <div>
            <Link
              href="/repositories"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
            >
              Go to Repositories
            </Link>
          </div>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-4 py-3 text-[13px] text-muted-foreground">
          <span>Showing 0 of 0 reviews</span>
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
