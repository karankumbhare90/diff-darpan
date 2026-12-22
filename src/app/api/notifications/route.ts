import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildReminderItems } from "@/lib/notifications/reminders";
import { SlidingWindowRateLimiter } from "@/lib/security/rate-limit";

const limiter = new SlidingWindowRateLimiter({
  maxRequests: 60,
  windowMs: 60_000,
  maxKeys: 10_000,
});

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!limiter.check(`notif:${ip}`).allowed) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const reviews = await prisma.review.findMany({
      include: {
        repository: true,
        pullRequest: true,
        findings: { select: { severity: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 15,
    });

    const items = buildReminderItems(
      reviews.map((r) => ({
        id: r.id,
        status: r.status,
        checkConclusion: r.checkConclusion,
        prNumber: r.pullRequest.number,
        repository: r.repository.fullName,
        errorCount: r.findings.filter((f) => f.severity === "error").length,
        createdAt: r.createdAt.toISOString(),
      }))
    );

    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
