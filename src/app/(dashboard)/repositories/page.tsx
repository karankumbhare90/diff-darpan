import { Suspense } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { CheckCircle2, FolderGit2, RefreshCw } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { siteConfig } from "@/lib/config";

interface GitHubRepo {
  id: number;
  full_name: string;
  private: boolean;
  default_branch: string;
  language: string | null;
  html_url: string;
  updated_at: string;
}

async function fetchUserRepos(accessToken: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    "https://api.github.com/user/repos?sort=updated&per_page=50",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) return [];
  return (await res.json()) as GitHubRepo[];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

async function RepositoriesContent() {
  const session = await getServerSession(authOptions);
  const accessToken = (session as { accessToken?: string } | null)?.accessToken;

  if (!accessToken) {
    return (
      <div className="rounded-xl bg-card border border-border p-12 text-center space-y-4">
        <FolderGit2 className="h-8 w-8 text-muted-foreground mx-auto" strokeWidth={1.8} />
        <div className="space-y-1">
          <h3 className="text-[18px] font-semibold text-ink">
            Sign in with GitHub to list repositories
          </h3>
          <p className="text-[14px] text-muted-foreground max-w-md mx-auto">
            Your current session does not have a GitHub access token. Sign in with
            GitHub to view and connect your repositories.
          </p>
        </div>
        <div>
          <Link
            href="/sign-in"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
          >
            Sign in with GitHub
          </Link>
        </div>
      </div>
    );
  }

  const repos = await fetchUserRepos(accessToken);

  if (repos.length === 0) {
    return (
      <div className="rounded-xl bg-card border border-border p-12 text-center space-y-3">
        <FolderGit2 className="h-8 w-8 text-muted-foreground mx-auto" strokeWidth={1.8} />
        <h3 className="text-[18px] font-semibold text-ink">No repositories found</h3>
        <p className="text-[14px] text-muted-foreground">
          No repositories were returned for your GitHub account.
        </p>
      </div>
    );
  }

  const selectedRepo = repos[0];

  return (
    <div className="space-y-6">
      {/* Top Card: Connected repositories */}
      <section className="rounded-xl bg-card border border-border overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 md:p-6 border-b border-border">
          <div className="space-y-1">
            <h3 className="text-[16px] font-semibold text-ink">
              Connected repositories
            </h3>
            <p className="text-[13px] text-muted-foreground">
              Manage check blocking, draft skipping, and rule overrides per repository.
            </p>
          </div>
          <Link
            href="/repositories"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-[13px] font-medium text-ink hover:bg-background transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.8} />
            Sync GitHub App
          </Link>
        </div>

        {/* Desktop / Tablet Table */}
        <div className="hidden sm:block">
          <table className="w-full border-collapse text-left">
            <thead className="bg-background border-b border-border">
              <tr className="h-10">
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Repository
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Status
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                  Block On
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden lg:table-cell">
                  Skip Drafts
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right hidden lg:table-cell">
                  Reviews
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                  Last Review
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {repos.slice(0, 10).map((repo, idx) => (
                <tr
                  key={repo.id}
                  className={`h-12 transition-colors ${
                    idx === 0 ? "bg-primary-50" : "hover:bg-background"
                  }`}
                >
                  <td className="px-4 font-mono text-[13px] font-medium text-primary">
                    {repo.full_name}
                  </td>
                  <td className="px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                      Connected
                    </span>
                  </td>
                  <td className="px-4 text-[13px] text-foreground hidden md:table-cell">
                    Error
                  </td>
                  <td className="px-4 text-[13px] text-foreground hidden lg:table-cell">
                    On
                  </td>
                  <td className="px-4 text-[13px] text-ink text-right tabular-nums hidden lg:table-cell">
                    0
                  </td>
                  <td className="px-4 text-[13px] text-muted-foreground tabular-nums hidden md:table-cell">
                    {formatDate(repo.updated_at)}
                  </td>
                  <td className="px-4 text-right">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[13px] font-medium text-primary hover:underline"
                    >
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="sm:hidden divide-y divide-border">
          {repos.slice(0, 10).map((repo) => (
            <div key={repo.id} className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-mono text-[13px] font-medium text-primary truncate">
                  {repo.full_name}
                </p>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-bg text-success border border-success-border text-[11px] font-medium shrink-0">
                  Connected
                </span>
              </div>
              <div className="flex items-center justify-between text-[12px] text-muted-foreground">
                <span>Block On: Error · Skip Drafts: On</span>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Card: Repository Settings */}
      <section className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="space-y-0.5">
            <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Repository Settings
            </h6>
            <h3 className="font-mono text-[16px] font-semibold text-ink">
              {selectedRepo.full_name}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
            Connected
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">
                Block PR check on severity
              </span>
              <select
                defaultValue="error"
                className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <option value="error">Error (recommended)</option>
                <option value="warning">Warning</option>
                <option value="never">Never (advisory only)</option>
              </select>
              <span className="text-[12px] text-muted-foreground mt-1">
                Controls when the GitHub Check reports failure.
              </span>
            </label>

            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">
                Maximum changed files per PR
              </span>
              <input
                type="number"
                defaultValue={siteConfig.review.maxFiles}
                className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
              <span className="text-[12px] text-muted-foreground mt-1">
                PRs exceeding this limit skip review with an explanation comment.
              </span>
            </label>

            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">
                Maximum diff lines per PR
              </span>
              <input
                type="number"
                defaultValue={siteConfig.review.maxChangedLines}
                className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
            </label>
          </div>

          <div className="space-y-4">
            <div className="rounded-lg bg-background border border-border p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-medium text-ink">
                  Skip draft pull requests
                </p>
                <p className="text-[12px] text-muted-foreground">
                  Wait until a PR is marked ready for review before running checks.
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                aria-label="Skip draft pull requests"
                className="h-5 w-5 accent-primary"
              />
            </div>

            <div className="rounded-lg bg-background border border-border p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-medium text-ink">Dry-Run Mode</p>
                <p className="text-[12px] text-muted-foreground">
                  Record findings in the dashboard without posting PR comments on GitHub.
                </p>
              </div>
              <input
                type="checkbox"
                aria-label="Dry-Run Mode"
                className="h-5 w-5 accent-primary"
              />
            </div>

            <div className="space-y-1 pt-1">
              <p className="text-[14px] font-medium text-ink">Rule overrides</p>
              <p className="text-[12px] text-muted-foreground">
                All MVP rules enabled for this repository. Manage individual rules on{" "}
                <Link href="/rules" className="text-primary hover:underline">
                  Rules
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-border">
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
          >
            Save Settings
          </button>
        </div>
      </section>
    </div>
  );
}

export default function RepositoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-64 rounded-xl bg-card border border-border" />
          <div className="h-80 rounded-xl bg-card border border-border" />
        </div>
      }
    >
      <RepositoriesContent />
    </Suspense>
  );
}
