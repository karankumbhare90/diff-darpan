import Link from "next/link";
import { FolderGit2 } from "lucide-react";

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

      <div className="rounded-xl bg-card border border-border p-12 text-center space-y-4">
        <FolderGit2 className="h-8 w-8 text-muted-foreground mx-auto" strokeWidth={1.8} />
        <div className="space-y-1">
          <h3 className="text-[18px] font-semibold text-ink">No repositories connected</h3>
          <p className="text-[14px] text-muted-foreground max-w-md mx-auto">
            Install the GitHub App on your account or organization to select repositories for automated React PR reviews.
          </p>
        </div>
      </div>
    </div>
  );
}
