"use client";

import { useState } from "react";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";

type SeverityOverride = "default" | "error" | "warning" | "suggestion" | "off";

export function RuleOverridesCard({ repos }: { repos: string[] }) {
  const [selectedRepo, setSelectedRepo] = useState(repos[0] ?? "all");
  const [overrides, setOverrides] = useState<Record<string, SeverityOverride>>({});

  function handleOverride(ruleId: string, value: SeverityOverride) {
    setOverrides((prev) => ({
      ...prev,
      [`${selectedRepo}:${ruleId}`]: value,
    }));
  }

  return (
    <div className="rounded-xl bg-card border border-border p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[16px] font-semibold text-ink">
            Per-Repository Rule Overrides
          </h3>
          <p className="text-[13px] text-muted-foreground">
            Customize rule severity or disable noisy rules for a specific repository.
          </p>
        </div>
        <select
          aria-label="Select repository for rule overrides"
          value={selectedRepo}
          onChange={(e) => setSelectedRepo(e.target.value)}
          className="h-9 px-3 rounded-lg bg-card border border-border text-[13px] font-medium text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <option value="all">All Repositories (Default)</option>
          {repos.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="divide-y divide-border">
        {MVP_RULES.slice(0, 6).map((rule) => {
          const key = `${selectedRepo}:${rule.id}`;
          const current = overrides[key] ?? "default";
          return (
            <div
              key={rule.id}
              className="py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <code className="text-[13px] font-medium text-ink">
                  {rule.id}
                </code>
                <p className="text-[12px] text-muted-foreground">
                  Default: {rule.defaultSeverity}
                </p>
              </div>
              <select
                aria-label={`Override for ${rule.id}`}
                value={current}
                onChange={(e) =>
                  handleOverride(rule.id, e.target.value as SeverityOverride)
                }
                className="h-8 px-2.5 rounded-lg bg-background border border-border text-[12px] font-medium text-ink focus:border-primary focus:outline-none"
              >
                <option value="default">Default ({rule.defaultSeverity})</option>
                <option value="error">Error</option>
                <option value="warning">Warning</option>
                <option value="suggestion">Suggestion</option>
                <option value="off">Disabled</option>
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
}
