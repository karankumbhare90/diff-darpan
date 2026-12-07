import { Suspense } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { FolderGit2, Lock, Globe } from "lucide-react";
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
                Visibility
              </th>
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                Default Branch
              </th>
              <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                Language
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {repos.map((repo) => (
              <tr key={repo.id} className="h-12 hover:bg-background transition-colors">
                <td className="px-4 font-mono text-[13px] font-medium text-ink">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    {repo.full_name}
                  </a>
                </td>
                <td className="px-4 text-[13px] text-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    {repo.private ? (
                      <Lock className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.8} />
                    ) : (
                      <Globe className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.8} />
                    )}
                    {repo.private ? "Private" : "Public"}
                  </span>
                </td>
                <td className="px-4 font-mono text-[13px] text-muted-foreground">
                  {repo.default_branch}
                </td>
                <td className="px-4 text-[13px] text-muted-foreground">
                  {repo.language ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="sm:hidden space-y-3">
        {repos.map((repo) => (
          <div
            key={repo.id}
            className="rounded-xl bg-card border border-border p-4 space-y-1.5"
          >
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] font-medium text-primary hover:underline block"
            >
              {repo.full_name}
            </a>
            <p className="text-[12px] text-muted-foreground">
              {repo.private ? "Private" : "Public"} · {repo.default_branch} ·{" "}
              {repo.language ?? "—"}
            </p>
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
            Your GitHub repositories available for automated React PR reviews.
          </p>
        </div>
        <Link
          href="/settings"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          Settings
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
