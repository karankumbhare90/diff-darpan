export type ReminderType = "pr_failed" | "review_blocked" | "review_completed";

export interface ReminderItem {
  id: string;
  type: ReminderType;
  title: string;
  message: string;
  href: string;
  createdAt: string;
}

export interface ReviewReminderSource {
  id: string;
  status: string;
  checkConclusion: string | null;
  prNumber: number;
  repository: string;
  errorCount: number;
  createdAt: string;
}

export function buildReminderItems(
  reviews: ReviewReminderSource[]
): ReminderItem[] {
  const items: ReminderItem[] = [];

  for (const r of reviews) {
    if (r.status === "failed") {
      items.push({
        id: `rem-${r.id}`,
        type: "pr_failed",
        title: `Review failed on ${r.repository} PR #${r.prNumber}`,
        message: "Worker failed to complete this review. Open Reviews to re-run.",
        href: "/reviews",
        createdAt: r.createdAt,
      });
    } else if (r.checkConclusion === "failure") {
      items.push({
        id: `rem-${r.id}`,
        type: "review_blocked",
        title: `PR #${r.prNumber} blocked on ${r.repository}`,
        message: `${r.errorCount} blocking ${r.errorCount === 1 ? "issue" : "issues"} found.`,
        href: "/reviews",
        createdAt: r.createdAt,
      });
    } else if (r.status === "completed") {
      items.push({
        id: `rem-${r.id}`,
        type: "review_completed",
        title: `Review completed for ${r.repository} PR #${r.prNumber}`,
        message: "Check passed with no blocking findings.",
        href: "/reviews",
        createdAt: r.createdAt,
      });
    }
  }

  return items;
}
