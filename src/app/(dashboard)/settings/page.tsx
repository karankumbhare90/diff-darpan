import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { SettingsClient } from "@/components/settings/SettingsClient";
import { authOptions } from "@/lib/auth";
import { siteConfig } from "@/lib/config";

async function SettingsContent() {
  const session = await getServerSession(authOptions);
  const githubConnected = Boolean(
    (session as { accessToken?: string } | null)?.accessToken
  );

  return (
    <SettingsClient
      userName={session?.user?.name ?? "—"}
      userEmail={session?.user?.email ?? "—"}
      githubConnected={githubConnected}
      maxFiles={siteConfig.review.maxFiles}
      maxChangedLines={siteConfig.review.maxChangedLines}
      maxTokensPerReview={siteConfig.ai.maxTokensPerReview}
    />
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
