"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ConnectGitHubButton } from "@/components/auth/ConnectGitHubButton";

type SettingsTab = "profile" | "workspace" | "github-app" | "notifications" | "ai" | "data";

const TABS: Array<{ id: SettingsTab; label: string }> = [
  { id: "profile", label: "Profile" },
  { id: "workspace", label: "Workspace" },
  { id: "github-app", label: "GitHub App" },
  { id: "notifications", label: "Notifications" },
  { id: "ai", label: "AI" },
  { id: "data", label: "Data" },
];

export function SettingsClient({
  userName,
  userEmail,
  githubConnected = false,
  maxFiles,
  maxChangedLines,
  maxTokensPerReview,
}: {
  userName: string;
  userEmail: string;
  githubConnected?: boolean;
  maxFiles: number;
  maxChangedLines: number;
  maxTokensPerReview: number;
}) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("workspace");
  const [workspaceName, setWorkspaceName] = useState("default-workspace");
  const [retention, setRetention] = useState("90d");
  const [slackUrl, setSlackUrl] = useState("");
  const [discordUrl, setDiscordUrl] = useState("");
  const [gmailAddress, setGmailAddress] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left Sub-Nav */}
      <nav
        aria-label="Settings sections"
        className="lg:col-span-3 rounded-xl bg-card border border-border p-2 flex lg:flex-col gap-1 overflow-x-auto"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`h-10 px-3 rounded-lg text-left text-[14px] whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-accent-bg text-primary font-semibold"
                  : "text-foreground font-medium hover:bg-background"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Right Content */}
      <div className="lg:col-span-9 space-y-6">
        {saved ? (
          <div
            role="status"
            className="rounded-lg bg-success-bg border border-success-border px-4 py-2.5 text-[13px] font-medium text-success flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            Settings saved.
          </div>
        ) : null}

        {activeTab === "profile" ? (
          <section className="rounded-xl bg-card border border-border p-6 space-y-4">
            <div className="border-b border-border pb-4">
              <h3 className="text-[16px] font-semibold text-ink">Profile</h3>
              <p className="text-[13px] text-muted-foreground">
                Your authenticated account details.
              </p>
            </div>
            <div className="space-y-3 text-[14px]">
              <div>
                <span className="text-muted-foreground">Name: </span>
                <span className="font-medium text-ink">{userName}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Email: </span>
                <span className="font-medium text-ink">{userEmail}</span>
              </div>
            </div>
          </section>
        ) : null}

        {activeTab === "workspace" ? (
          <>
            <form
              onSubmit={handleSave}
              className="rounded-xl bg-card border border-border overflow-hidden"
            >
              <div className="p-6 border-b border-border space-y-1">
                <h3 className="text-[16px] font-semibold text-ink">
                  Workspace settings
                </h3>
                <p className="text-[13px] text-muted-foreground">
                  Configure organization-wide defaults for {workspaceName}.
                </p>
              </div>

              <div className="p-6 space-y-4">
                <label className="flex flex-col">
                  <span className="text-[14px] font-medium text-ink mb-1.5">
                    Workspace name <span className="text-destructive">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  />
                  <span className="text-[12px] text-muted-foreground mt-1">
                    Displayed in PR review headers and audit logs.
                  </span>
                </label>

                <label className="flex flex-col">
                  <span className="text-[14px] font-medium text-ink mb-1.5">
                    Default date format
                  </span>
                  <input
                    type="text"
                    disabled
                    value="DD MMM YYYY (02 Dec 2026)"
                    className="h-10 px-3 rounded-lg bg-background border border-border text-[14px] text-muted-foreground cursor-not-allowed"
                  />
                </label>

                <label className="flex flex-col">
                  <span className="text-[14px] font-medium text-ink mb-1.5">
                    Review retention window
                  </span>
                  <select
                    value={retention}
                    onChange={(e) => setRetention(e.target.value)}
                    className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <option value="30d">30 days</option>
                    <option value="90d">90 days</option>
                    <option value="365d">365 days</option>
                  </select>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4 bg-background">
                <button
                  type="button"
                  onClick={() => setWorkspaceName("default-workspace")}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink hover:bg-background transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
                >
                  Save Settings
                </button>
              </div>
            </form>

            <section className="rounded-xl bg-destructive-bg border border-destructive-border p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-[16px] font-semibold text-destructive">
                  Delete workspace
                </h3>
                <p className="text-[13px] text-muted-foreground">
                  Permanently deletes {workspaceName}, repository connections, and PR review records.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-destructive-border bg-card px-4 text-[14px] font-semibold text-destructive hover:bg-destructive-bg transition-colors"
              >
                Delete Workspace
              </button>
            </section>
          </>
        ) : null}

        {activeTab === "github-app" ? (
          <section className="rounded-xl bg-card border border-border p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[16px] font-semibold text-ink">GitHub App</h3>
              {githubConnected ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                  Connected
                </span>
              ) : null}
            </div>
            <p className="text-[14px] text-muted-foreground">
              {githubConnected
                ? "Your GitHub account is connected. You can list repositories and manage pull request reviews."
                : "Connect your GitHub account to list repositories and manage pull request reviews."}
            </p>
            <div>
              <ConnectGitHubButton
                callbackUrl="/repositories"
                label={githubConnected ? "Reconnect GitHub" : "Connect GitHub"}
              />
            </div>
          </section>
        ) : null}

        {activeTab === "notifications" ? (
          <form
            onSubmit={handleSave}
            className="rounded-xl bg-card border border-border overflow-hidden"
          >
            <div className="p-6 border-b border-border space-y-1">
              <h3 className="text-[16px] font-semibold text-ink">
                Notification Connectors
              </h3>
              <p className="text-[13px] text-muted-foreground">
                Connect Slack, Discord, or Gmail to receive alerts when a PR fails or is blocked.
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div className="rounded-lg bg-background border border-border p-4 space-y-2 text-[12px] leading-[18px] text-muted-foreground">
                <p className="font-semibold text-ink">How to get your webhook URL:</p>
                <p>
                  <strong className="text-ink">Slack:</strong> Open{" "}
                  <span className="font-mono">api.slack.com/apps</span> → Create App →{" "}
                  <strong className="text-ink">Incoming Webhooks</strong> → Activate &amp;{" "}
                  <strong className="text-ink">Add New Webhook to Workspace</strong>.
                </p>
                <p>
                  <strong className="text-ink">Discord:</strong> Open Server Settings →{" "}
                  <strong className="text-ink">Integrations → Webhooks → New Webhook</strong> →{" "}
                  <strong className="text-ink">Copy Webhook URL</strong>.
                </p>
              </div>

              <label className="flex flex-col">
                <span className="text-[14px] font-medium text-ink mb-1.5">
                  Slack Webhook URL
                </span>
                <input
                  type="url"
                  value={slackUrl}
                  onChange={(e) => setSlackUrl(e.target.value)}
                  placeholder="https://hooks.slack.com/services/..."
                  className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-[14px] font-medium text-ink mb-1.5">
                  Discord Webhook URL
                </span>
                <input
                  type="url"
                  value={discordUrl}
                  onChange={(e) => setDiscordUrl(e.target.value)}
                  placeholder="https://discord.com/api/webhooks/..."
                  className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-[14px] font-medium text-ink mb-1.5">
                  Gmail / Email Address
                </span>
                <input
                  type="email"
                  value={gmailAddress}
                  onChange={(e) => setGmailAddress(e.target.value)}
                  placeholder="team@example.com"
                  className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
              </label>
            </div>
            <div className="flex justify-end border-t border-border px-6 py-4 bg-background">
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
              >
                Save Connectors
              </button>
            </div>
          </form>
        ) : null}

        {activeTab === "ai" ? (
          <section className="rounded-xl bg-card border border-border p-6 space-y-4">
            <h3 className="text-[16px] font-semibold text-ink">Review &amp; AI Limits</h3>
            <div className="space-y-3 text-[14px]">
              <div>
                <span className="text-muted-foreground">Max files per PR: </span>
                <span className="font-medium text-ink tabular-nums">{maxFiles}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Max changed lines per PR: </span>
                <span className="font-medium text-ink tabular-nums">{maxChangedLines}</span>
              </div>
              <div>
                <span className="text-muted-foreground">AI token cap per review: </span>
                <span className="font-medium text-ink tabular-nums">{maxTokensPerReview}</span>
              </div>
            </div>
          </section>
        ) : null}

        {activeTab === "data" ? (
          <section className="rounded-xl bg-card border border-border p-6 space-y-3">
            <h3 className="text-[16px] font-semibold text-ink">Data &amp; Export</h3>
            <p className="text-[14px] text-muted-foreground">
              Export workspace review history as CSV once reviews are recorded.
            </p>
          </section>
        ) : null}
      </div>
    </div>
  );
}
