import { describe, expect, it } from "vitest";
import { buildReminderItems } from "../src/lib/notifications/reminders";

describe("buildReminderItems", () => {
  it("creates pr_failed, review_blocked, and review_completed reminders", () => {
    const items = buildReminderItems([
      {
        id: "1",
        status: "failed",
        checkConclusion: null,
        prNumber: 12,
        repository: "org/app",
        errorCount: 0,
        createdAt: "2026-12-22T10:00:00Z",
      },
      {
        id: "2",
        status: "completed",
        checkConclusion: "failure",
        prNumber: 13,
        repository: "org/app",
        errorCount: 2,
        createdAt: "2026-12-22T11:00:00Z",
      },
      {
        id: "3",
        status: "completed",
        checkConclusion: "success",
        prNumber: 14,
        repository: "org/app",
        errorCount: 0,
        createdAt: "2026-12-22T12:00:00Z",
      },
    ]);

    expect(items).toHaveLength(3);
    expect(items[0].type).toBe("pr_failed");
    expect(items[1].type).toBe("review_blocked");
    expect(items[1].message).toContain("2 blocking issues");
    expect(items[2].type).toBe("review_completed");
  });
});
