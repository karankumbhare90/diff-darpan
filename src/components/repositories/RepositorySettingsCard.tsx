"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface RepositorySettingsCardProps {
  repoFullName: string;
  defaultMaxFiles: number;
  defaultMaxChangedLines: number;
}

export function RepositorySettingsCard({
  repoFullName,
  defaultMaxFiles,
  defaultMaxChangedLines,
}: RepositorySettingsCardProps) {
  const [blockOn, setBlockOn] = useState("error");
  const [maxFiles, setMaxFiles] = useState(defaultMaxFiles);
  const [maxChangedLines, setMaxChangedLines] = useState(defaultMaxChangedLines);
  const [skipDrafts, setSkipDrafts] = useState(true);
  const [dryRun, setDryRun] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <form
      onSubmit={handleSave}
      className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="space-y-0.5">
          <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
            Repository Settings
          </h6>
          <h3 className="font-mono text-[16px] font-semibold text-ink">
            {repoFullName}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
          Connected
        </span>
      </div>

      {saved ? (
        <div
          role="status"
          className="rounded-lg bg-success-bg border border-success-border px-4 py-2.5 text-[13px] font-medium text-success flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.8} />
          Settings saved for {repoFullName}.
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <label className="flex flex-col">
            <span className="text-[14px] font-medium text-ink mb-1.5">
              Block PR check on severity
            </span>
            <select
              value={blockOn}
              onChange={(e) => setBlockOn(e.target.value)}
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="error">Error (recommended)</option>
              <option value="warning">Warning</option>
              <option value="never">Never (advisory only)</option>
            </select>
            <span className="text-[12px] text-muted-foreground mt-1">
              Controls when the GitHub Check reports failure.
            </span>
          </label>

          <label className="flex flex-col">
            <span className="text-[14px] font-medium text-ink mb-1.5">
              Maximum changed files per PR
            </span>
            <input
              type="number"
              min={1}
              max={500}
              value={maxFiles}
              onChange={(e) => setMaxFiles(Number(e.target.value) || defaultMaxFiles)}
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            />
            <span className="text-[12px] text-muted-foreground mt-1">
              PRs exceeding this limit skip review with an explanation comment.
            </span>
          </label>

          <label className="flex flex-col">
            <span className="text-[14px] font-medium text-ink mb-1.5">
              Maximum diff lines per PR
            </span>
            <input
              type="number"
              min={10}
              max={20000}
              value={maxChangedLines}
              onChange={(e) =>
                setMaxChangedLines(Number(e.target.value) || defaultMaxChangedLines)
              }
              className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            />
          </label>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg bg-background border border-border p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[14px] font-medium text-ink">
                Skip draft pull requests
              </p>
              <p className="text-[12px] text-muted-foreground">
                Wait until a PR is marked ready for review before running checks.
              </p>
            </div>
            <input
              type="checkbox"
              checked={skipDrafts}
              onChange={(e) => setSkipDrafts(e.target.checked)}
              aria-label="Skip draft pull requests"
              className="h-5 w-5 accent-primary cursor-pointer"
            />
          </div>

          <div className="rounded-lg bg-background border border-border p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[14px] font-medium text-ink">Dry-Run Mode</p>
              <p className="text-[12px] text-muted-foreground">
                Record findings in the dashboard without posting PR comments on GitHub.
              </p>
            </div>
            <input
              type="checkbox"
              checked={dryRun}
              onChange={(e) => setDryRun(e.target.checked)}
              aria-label="Dry-Run Mode"
              className="h-5 w-5 accent-primary cursor-pointer"
            />
          </div>

          <div className="space-y-1 pt-1">
            <p className="text-[14px] font-medium text-ink">Rule overrides</p>
            <p className="text-[12px] text-muted-foreground">
              All MVP rules enabled for this repository. Manage individual rules on{" "}
              <Link href="/rules" className="text-primary hover:underline">
                Rules
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-2 border-t border-border">
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover active:scale-[0.98] transition-colors"
        >
          Save Settings
        </button>
      </div>
    </form>
  );
}
