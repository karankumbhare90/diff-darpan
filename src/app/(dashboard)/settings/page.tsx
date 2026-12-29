import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { SettingsClient } from "@/components/settings/SettingsClient";
import {
  WebhookActivityCard,
  type WebhookLogItem,
} from "@/components/settings/WebhookActivityCard";
import { authOptions } from "@/lib/auth";
import { siteConfig } from "@/lib/config";
import { prisma } from "@/lib/prisma";

async function SettingsContent() {
  const session = await getServerSession(authOptions);
  const githubConnected = Boolean(
    (session as { accessToken?: string } | null)?.accessToken
  );

  let logs: WebhookLogItem[] = [];
  try {
    const reviews = await prisma.review.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        repository: { select: { fullName: true } },
        pullRequest: { select: { number: true } },
      },
    });
    logs = reviews.map((r) => ({
      id: r.id,
      repoName: r.repository.fullName,
      prNumber: r.pullRequest.number,
      status: r.status,
      createdAt: r.createdAt.toISOString().slice(0, 16).replace("T", " "),
    }));
  } catch {
    // Fallback to empty logs
  }

  return (
    <div className="space-y-6">
      <SettingsClient
        userName={session?.user?.name ?? "—"}
        userEmail={session?.user?.email ?? "—"}
        githubConnected={githubConnected}
        maxFiles={siteConfig.review.maxFiles}
        maxChangedLines={siteConfig.review.maxChangedLines}
        maxTokensPerReview={siteConfig.ai.maxTokensPerReview}
      />
      <WebhookActivityCard logs={logs} />
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-pulse">
          <div className="lg:col-span-3 h-52 rounded-xl bg-card border border-border" />
          <div className="lg:col-span-9 h-80 rounded-xl bg-card border border-border" />
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}
