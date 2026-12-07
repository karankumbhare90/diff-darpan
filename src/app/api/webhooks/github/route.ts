import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enqueueReviewJob } from "@/lib/queue";
import {
  isReviewablePullRequestAction,
  verifyGitHubSignature,
} from "@/lib/github/webhooks";
import { SlidingWindowRateLimiter } from "@/lib/security/rate-limit";

const webhookRateLimiter = new SlidingWindowRateLimiter({
  maxRequests: 120,
  windowMs: 60_000,
  maxKeys: 10_000,
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const rate = webhookRateLimiter.check(`webhook:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-hub-signature-256");
  const secret = process.env.GITHUB_APP_WEBHOOK_SECRET;

  if (!verifyGitHubSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const deliveryId = req.headers.get("x-github-delivery");
  const event = req.headers.get("x-github-event");
  if (!deliveryId || !event) {
    return NextResponse.json({ error: "Missing GitHub headers" }, { status: 400 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const action = typeof payload.action === "string" ? payload.action : null;

  // Duplicate delivery protection
  const existing = await prisma.webhookEvent.findUnique({
    where: { deliveryId },
    select: { id: true },
  });
  if (existing) {
    return NextResponse.json({ status: "duplicate_ignored" }, { status: 200 });
  }

  await prisma.webhookEvent.create({
    data: {
      deliveryId,
      event,
      action,
    },
  });

  if (!isReviewablePullRequestAction(event, action)) {
    return NextResponse.json({ status: "ignored_event" }, { status: 200 });
  }

  const installation = payload.installation as { id?: number } | undefined;
  const repository = payload.repository as { full_name?: string } | undefined;
  const pullRequest = payload.pull_request as
    | { number?: number; head?: { sha?: string } }
    | undefined;

  if (
    !installation?.id ||
    !repository?.full_name ||
    !pullRequest?.number ||
    !pullRequest?.head?.sha
  ) {
    return NextResponse.json({ error: "Incomplete pull_request payload" }, { status: 400 });
  }

  const job = await enqueueReviewJob({
    deliveryId,
    installationId: installation.id,
    repositoryFullName: repository.full_name,
    pullRequestNumber: pullRequest.number,
    headSha: pullRequest.head.sha,
  });

  return NextResponse.json({ status: "queued", jobId: job.jobId }, { status: 202 });
}
