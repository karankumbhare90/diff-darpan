import { Suspense } from "react";
import Link from "next/link";
import { ExportReviewButtons } from "@/components/reviews/ExportReviewButtons";
import { notFound } from "next/navigation";
import { AlertCircle, AlertTriangle, ArrowLeft, Info, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";

function SeverityBadge({ severity }: { severity: string }) {
  if (severity === "error") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Error
      </span>
    );
  }
  if (severity === "warning") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-warning-bg text-warning border border-warning-border text-[12px] font-medium">
        <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Warning
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-info-bg text-info border border-info-border text-[12px] font-medium">
      <Info className="w-3.5 h-3.5" strokeWidth={1.8} />
      Suggestion
    </span>
  );
}

async function ReviewDetailContent({ id }: { id: string }) {
  const review = await prisma.review
    .findUnique({
      where: { id },
      include: {
        repository: true,
        pullRequest: true,
        findings: { orderBy: [{ filePath: "asc" }, { line: "asc" }] },
      },
    })
    .catch(() => null);

  if (!review) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
            Back to Reviews
          </Link>
          <h1 className="text-[24px] leading-[32px] font-bold tracking-[-0.02em] text-ink">
            PR #{review.pullRequest.number}: {review.pullRequest.title}
          </h1>
          <p className="text-[13px] text-muted-foreground font-mono">
            {review.repository.fullName} · @{review.pullRequest.authorLogin} ·{" "}
            {review.headSha.slice(0, 7)}
          </p>
        </div>
        <ExportReviewButtons
          prNumber={review.pullRequest.number}
          prTitle={review.pullRequest.title}
          repoName={review.repository.fullName}
          status={review.status}
          findings={review.findings}
        />
      </div>

      {/* Summary Card */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-card border border-border p-4 space-y-1">
          <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
            Files Reviewed
          </h6>
          <p className="text-[20px] font-bold text-ink tabular-nums">
            {review.filesReviewed}
          </p>
        </div>
        <div className="rounded-xl bg-card border border-border p-4 space-y-1">
          <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
            Files Skipped
          </h6>
          <p className="text-[20px] font-bold text-ink tabular-nums">
            {review.filesSkipped}
          </p>
        </div>
        <div className="rounded-xl bg-card border border-border p-4 space-y-1">
          <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
            AI Tokens Used
          </h6>
          <p className="text-[20px] font-bold text-ink tabular-nums">
            {review.aiTokensUsed}
          </p>
        </div>
        <div className="rounded-xl bg-card border border-border p-4 space-y-1">
          <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
            Check Conclusion
          </h6>
          <p className="text-[16px] font-semibold text-ink capitalize">
            {review.checkConclusion ?? review.status}
          </p>
        </div>
      </div>

      {/* Findings */}
      <div className="space-y-4">
        <h2 className="text-[18px] font-semibold text-ink">
          Findings ({review.findings.length})
        </h2>
        {review.findings.length === 0 ? (
          <div className="rounded-xl bg-card border border-border p-8 text-center text-[14px] text-muted-foreground">
            No React findings in the changed files.
          </div>
        ) : (
          review.findings.map((finding) => (
            <article
              key={finding.id}
              className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <SeverityBadge severity={finding.severity} />
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-neutral-bg text-neutral border border-border font-mono text-[12px] font-medium">
                    {finding.ruleId}
                  </span>
                  {finding.explanation ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-bg text-primary border border-primary-200 text-[12px] font-medium">
                      <Sparkles className="w-3.5 h-3.5" strokeWidth={1.8} />
                      AI-explained
                    </span>
                  ) : null}
                </div>
                <span className="font-mono text-[12px] text-muted-foreground">
                  {finding.filePath}:{finding.line}
                </span>
              </div>

              <p className="text-[14px] font-medium text-ink">{finding.message}</p>

              {finding.explanation ? (
                <p className="text-[13px] text-muted-foreground">
                  {finding.explanation}
                </p>
              ) : null}

              {finding.suggestedFix ? (
                <pre className="bg-background border border-border rounded-lg p-3 font-mono text-[13px] text-foreground overflow-x-auto">
                  <code>{finding.suggestedFix}</code>
                </pre>
              ) : null}
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export default async function ReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-24 rounded-xl bg-card border border-border" />
          <div className="h-64 rounded-xl bg-card border border-border" />
        </div>
      }
    >
      <ReviewDetailContent id={id} />
    </Suspense>
  );
}
