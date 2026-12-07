import Link from "next/link";
import { GitPullRequest } from "lucide-react";

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
          Reviews
        </h1>
        <p className="text-[14px] leading-[22px] text-muted-foreground">
          Pull request reviews will appear here once a repository is connected.
        </p>
      </div>

      <div className="rounded-xl bg-card border border-border p-12 text-center space-y-4">
        <GitPullRequest className="h-8 w-8 text-muted-foreground mx-auto" strokeWidth={1.8} />
        <div className="space-y-1">
          <h3 className="text-[18px] font-semibold text-ink">No reviews yet</h3>
          <p className="text-[14px] text-muted-foreground">
            Connect a GitHub repository and open a pull request to run your first review.
          </p>
        </div>
        <div>
          <Link
            href="/rules"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
          >
            View Active Rules
          </Link>
        </div>
      </div>
    </div>
  );
}
