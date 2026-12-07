import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { siteConfig } from "@/lib/config";

async function ProfileSection() {
  const session = await getServerSession(authOptions);

  return (
    <section className="rounded-xl bg-card border border-border p-6 space-y-4">
      <h3 className="text-[16px] font-semibold text-ink">Profile</h3>
      <div className="space-y-3 text-[14px]">
        <div>
          <span className="text-muted-foreground">Name: </span>
          <span className="font-medium text-ink">{session?.user?.name ?? "—"}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Email: </span>
          <span className="font-medium text-ink">{session?.user?.email ?? "—"}</span>
        </div>
      </div>
    </section>
  );
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-[24px] leading-[32px] lg:text-[28px] lg:leading-[36px] font-bold tracking-[-0.02em] text-ink">
          Settings
        </h1>
        <p className="text-[14px] leading-[22px] text-muted-foreground">
          Configure your profile, workspace, GitHub App connection, and AI token caps.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Suspense
          fallback={
            <div className="rounded-xl bg-card border border-border p-6 h-36 animate-pulse" />
          }
        >
          <ProfileSection />
        </Suspense>

        <section className="rounded-xl bg-card border border-border p-6 space-y-4">
          <h3 className="text-[16px] font-semibold text-ink">Review & AI Limits</h3>
          <div className="space-y-3 text-[14px]">
            <div>
              <span className="text-muted-foreground">Max files per PR: </span>
              <span className="font-medium text-ink tabular-nums">
                {siteConfig.review.maxFiles}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Max changed lines per PR: </span>
              <span className="font-medium text-ink tabular-nums">
                {siteConfig.review.maxChangedLines}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">AI token cap per review: </span>
              <span className="font-medium text-ink tabular-nums">
                {siteConfig.ai.maxTokensPerReview}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
