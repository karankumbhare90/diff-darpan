import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ReviewsClient, type ReviewRow } from "@/components/reviews/ReviewsClient";

async function getReviewsData(): Promise<{
  rows: ReviewRow[];
  nowMs: number;
  availableRepositories: string[];
  availableAuthors: string[];
}> {
  const nowMs = Date.now();
  const session = await getServerSession(authOptions);
  const accessToken = (session as { accessToken?: string } | null)?.accessToken;
  const availableAuthors = session?.user?.name ? [session.user.name] : [];

  let availableRepositories: string[] = [];
  if (accessToken) {
    try {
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
      if (res.ok) {
        const repos = (await res.json()) as Array<{ full_name: string }>;
        availableRepositories = repos.map((r) => r.full_name);
      }
    } catch {
      availableRepositories = [];
    }
  }

  try {
    const reviews = await prisma.review.findMany({
      include: {
        repository: true,
        pullRequest: true,
        findings: { select: { severity: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    const rows = reviews.map((r) => ({
      id: r.id,
      prNumber: r.pullRequest.number,
      prTitle: r.pullRequest.title,
      repository: r.repository.fullName,
      author: r.pullRequest.authorLogin,
      status: r.status,
      filesReviewed: r.filesReviewed,
      errors: r.findings.filter((f) => f.severity === "error").length,
      warnings: r.findings.filter((f) => f.severity === "warning").length,
      suggestions: r.findings.filter((f) => f.severity === "suggestion").length,
      checkConclusion: r.checkConclusion,
      createdAt: r.createdAt.toISOString(),
    }));
    return { rows, nowMs, availableRepositories, availableAuthors };
  } catch {
    return { rows: [], nowMs, availableRepositories, availableAuthors };
  }
}

async function ReviewsContent() {
  const { rows, nowMs, availableRepositories, availableAuthors } =
    await getReviewsData();
  return (
    <ReviewsClient
      reviews={rows}
      nowMs={nowMs}
      availableRepositories={availableRepositories}
      availableAuthors={availableAuthors}
    />
  );
}

export default function ReviewsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-24 rounded-xl bg-card border border-border" />
          <div className="h-64 rounded-xl bg-card border border-border" />
        </div>
      }
    >
      <ReviewsContent />
    </Suspense>
  );
}
