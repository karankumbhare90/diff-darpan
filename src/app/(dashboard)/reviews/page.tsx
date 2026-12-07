import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { ReviewsClient, type ReviewRow } from "@/components/reviews/ReviewsClient";

async function getReviewsData(): Promise<{ rows: ReviewRow[]; nowMs: number }> {
  const nowMs = Date.now();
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
    return { rows, nowMs };
  } catch {
    return { rows: [], nowMs };
  }
}

async function ReviewsContent() {
  const { rows, nowMs } = await getReviewsData();
  return <ReviewsClient reviews={rows} nowMs={nowMs} />;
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
