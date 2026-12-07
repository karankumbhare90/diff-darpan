"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, AlertTriangle, Info } from "lucide-react";
import type { Severity } from "@/lib/review/types";

export interface RuleViewItem {
  id: string;
  category: string;
  defaultSeverity: Severity;
  description: string;
  failingFixture: string;
  cleanFixture: string;
}

function SeverityBadge({ severity }: { severity: Severity }) {
  if (severity === "error") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Error
      </span>
    );
  }
  if (severity === "warning") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-warning-bg text-warning border border-warning-border text-[12px] font-medium">
        <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.8} />
        Warning
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-info-bg text-info border border-info-border text-[12px] font-medium">
      <Info className="w-3.5 h-3.5" strokeWidth={1.8} />
      Suggestion
    </span>
  );
}

export function RulesClient({
  rules,
  repositories = [],
}: {
  rules: RuleViewItem[];
  repositories?: string[];
}) {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const filteredRules = q
    ? rules.filter(
        (r) =>
          r.id.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)
      )
    : rules;

  const [selectedRuleId, setSelectedRuleId] = useState<string | null>(
    filteredRules[0]?.id ?? null
  );
  const [disabledMap, setDisabledMap] = useState<Record<string, Set<string>>>({});

  const selectedRule = filteredRules.find((r) => r.id === selectedRuleId) ?? null;

  const toggleRuleSelection = (id: string) => {
    setSelectedRuleId((prev) => (prev === id ? null : id));
  };

  const toggleRepoForRule = (ruleId: string, repo: string) => {
    setDisabledMap((prev) => {
      const next = { ...prev };
      const currentSet = new Set(next[ruleId] ?? []);
      if (currentSet.has(repo)) {
        currentSet.delete(repo);
      } else {
        currentSet.add(repo);
      }
      next[ruleId] = currentSet;
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Card: MVP Rule Catalogue */}
      <section className="rounded-xl bg-card border border-border overflow-hidden">
        <div className="p-4 md:p-6 border-b border-border space-y-1">
          <h3 className="text-[16px] font-semibold text-ink">
            MVP Rule Catalogue ({rules.length} Rules)
          </h3>
          <p className="text-[13px] text-muted-foreground">
            Select a rule to inspect its failing and clean fixtures or toggle it per repository.
          </p>
        </div>

        {/* Desktop / Tablet Table */}
        <div className="hidden sm:block">
          <table className="w-full border-collapse text-left">
            <thead className="bg-background border-b border-border">
              <tr className="h-10">
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Rule ID
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Category
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Default Severity
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                  Source
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right">
                  Disabled In
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRules.map((rule) => {
                const isActive = rule.id === selectedRuleId;
                const disabledCount = disabledMap[rule.id]?.size ?? 0;
                return (
                  <tr
                    key={rule.id}
                    onClick={() => toggleRuleSelection(rule.id)}
                    className={`h-12 cursor-pointer transition-colors ${
                      isActive ? "bg-primary-50" : "hover:bg-background"
                    }`}
                  >
                    <td className="px-4 font-mono text-[13px] font-medium text-primary">
                      {rule.id}
                    </td>
                    <td className="px-4 text-[13px] text-foreground capitalize">
                      {rule.category}
                    </td>
                    <td className="px-4">
                      <SeverityBadge severity={rule.defaultSeverity} />
                    </td>
                    <td className="px-4 hidden md:table-cell">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-info border border-info-border text-[12px] font-medium">
                        Static
                      </span>
                    </td>
                    <td className="px-4 text-[13px] text-muted-foreground text-right tabular-nums">
                      {disabledCount} {disabledCount === 1 ? "repo" : "repos"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="sm:hidden divide-y divide-border">
          {filteredRules.map((rule) => {
            const isActive = rule.id === selectedRuleId;
            return (
              <div
                key={rule.id}
                onClick={() => toggleRuleSelection(rule.id)}
                className={`p-4 space-y-2 cursor-pointer transition-colors ${
                  isActive ? "bg-primary-50" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-mono text-[13px] font-medium text-primary">
                    {rule.id}
                  </p>
                  <SeverityBadge severity={rule.defaultSeverity} />
                </div>
                <p className="text-[12px] text-muted-foreground capitalize">
                  {rule.category} · Static
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Card: Rule Inspector */}
      {selectedRule ? (
        <section className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-mono text-[16px] font-semibold text-ink">
                {selectedRule.id}
              </h3>
              <SeverityBadge severity={selectedRule.defaultSeverity} />
            </div>
            <p className="text-[14px] leading-[22px] text-muted-foreground">
              {selectedRule.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-destructive">
                Failing Fixture
              </h6>
              <pre className="bg-background border border-border rounded-lg p-3 font-mono text-[13px] leading-[20px] text-foreground overflow-x-auto">
                <code>{selectedRule.failingFixture}</code>
              </pre>
            </div>

            <div className="space-y-2">
              <h6 className="text-[11px] font-semibold uppercase tracking-[0.04em] text-primary">
                Clean Fixture
              </h6>
              <pre className="bg-background border border-border rounded-lg p-3 font-mono text-[13px] leading-[20px] text-foreground overflow-x-auto">
                <code>{selectedRule.cleanFixture}</code>
              </pre>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-border">
            <h4 className="text-[14px] font-semibold text-ink">
              Per-repository status
            </h4>
            {repositories.length === 0 ? (
              <p className="text-[13px] text-muted-foreground">
                Sign in with GitHub to toggle this rule per repository.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {repositories.slice(0, 6).map((repo) => {
                  const isDisabled = disabledMap[selectedRule.id]?.has(repo) ?? false;
                  return (
                    <label
                      key={repo}
                      className="rounded-lg bg-background border border-border px-4 py-3 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="font-mono text-[13px] text-ink truncate">
                        {repo}
                      </span>
                      <input
                        type="checkbox"
                        checked={!isDisabled}
                        onChange={() => toggleRepoForRule(selectedRule.id, repo)}
                        className="h-4 w-4 accent-primary cursor-pointer shrink-0"
                      />
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
