import { Suspense } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { CheckCircle2, FolderGit2, Globe, Lock } from "lucide-react";
import { authOptions } from "@/lib/auth";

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

async function RepositoriesList() {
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

  return (
    <>
      {/* Desktop / Tablet Table */}
      <div className="hidden sm:block bg-card border border-border rounded-xl overflow-hidden">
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
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                Updated
              </th>
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {repos.map((repo) => (
              <tr key={repo.id} className="h-14 hover:bg-background transition-colors">
                <td className="px-4">
                  <div className="flex items-center gap-2">
                    {repo.private ? (
                      <Lock className="h-4 w-4 text-muted-foreground shrink-0" strokeWidth={1.8} />
                    ) : (
                      <Globe className="h-4 w-4 text-muted-foreground shrink-0" strokeWidth={1.8} />
                    )}
                    <div>
                      <p className="font-mono text-[13px] font-medium text-ink">
                        {repo.full_name}
                      </p>
                      <p className="text-[12px] text-muted-foreground">
                        {repo.default_branch} · {repo.language ?? "—"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                    Available
                  </span>
                </td>
                <td className="px-4 text-[13px] text-foreground hidden md:table-cell">
                  Error
                </td>
                <td className="px-4 text-[13px] text-foreground hidden lg:table-cell">
                  Yes
                </td>
                <td className="px-4 text-[13px] text-muted-foreground tabular-nums hidden md:table-cell">
                  {formatDate(repo.updated_at)}
                </td>
                <td className="px-4 text-right">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-card px-3 text-[13px] font-medium text-ink hover:bg-background transition-colors"
                  >
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards (no horizontal scroll) */}
      <div className="sm:hidden space-y-3">
        {repos.map((repo) => (
          <div
            key={repo.id}
            className="rounded-xl bg-card border border-border p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5 min-w-0">
                <p className="font-mono text-[13px] font-medium text-ink truncate">
                  {repo.full_name}
                </p>
                <p className="text-[12px] text-muted-foreground">
                  {repo.private ? "Private" : "Public"} · {repo.default_branch} ·{" "}
                  {repo.language ?? "—"}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-bg text-success border border-success-border text-[11px] font-medium shrink-0">
                Available
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border text-[12px] text-muted-foreground">
              <span>Block On: Error · Skip Drafts: Yes</span>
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
    </>
  );
}

export default function RepositoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
            Repositories
          </h1>
          <p className="text-[14px] leading-[22px] text-muted-foreground">
            Manage connected GitHub repositories, merge-check thresholds, and draft PR rules.
          </p>
        </div>
        <Link
          href="/settings"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          Connect Repository
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="rounded-xl bg-card border border-border p-6 h-48 animate-pulse" />
        }
      >
        <RepositoriesList />
      </Suspense>
    </div>
  );
}
