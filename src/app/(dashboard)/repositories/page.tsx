import { Suspense } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { FolderGit2 } from "lucide-react";
import {
  RepositoriesClient,
  type RepoItem,
} from "@/components/repositories/RepositoriesClient";
import { authOptions } from "@/lib/auth";
import { siteConfig } from "@/lib/config";

async function fetchUserRepos(accessToken: string): Promise<RepoItem[]> {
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
  return (await res.json()) as RepoItem[];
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

  return (
    <RepositoriesClient
      repos={repos}
      defaultMaxFiles={siteConfig.review.maxFiles}
      defaultMaxChangedLines={siteConfig.review.maxChangedLines}
    />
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
