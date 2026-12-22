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
  const session = await getServerSession(authOptions);
  const nowMs = Date.now();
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

    if (accessToken) {
      try {
        const prRes = await fetch(
          "https://api.github.com/search/issues?q=is:pr+is:open+author:@me&per_page=20",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              Accept: "application/vnd.github+json",
            },
            next: { revalidate: 30 },
          }
        );
        if (prRes.ok) {
          const prData = (await prRes.json()) as {
            items?: Array<{
              id: number;
              number: number;
              title: string;
              repository_url: string;
              user?: { login?: string };
              created_at: string;
            }>;
          };
          const existingKeys = new Set(
            rows.map((r) => `${r.repository}#${r.prNumber}`)
          );
          for (const pr of prData.items ?? []) {
            const repoName = pr.repository_url.split("/repos/")[1] ?? "github/repo";
            if (existingKeys.has(`${repoName}#${pr.number}`)) continue;
            rows.push({
              id: `gh-${pr.id}`,
              prNumber: pr.number,
              prTitle: pr.title,
              repository: repoName,
              author: pr.user?.login ?? "you",
              status: "queued",
              filesReviewed: 0,
              errors: 0,
              warnings: 0,
              suggestions: 0,
              checkConclusion: "neutral",
              createdAt: pr.created_at,
            });
          }
        }
      } catch {
        // Ignore GitHub search errors
      }
    }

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
