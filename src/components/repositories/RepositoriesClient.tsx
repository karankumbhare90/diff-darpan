"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, RefreshCw } from "lucide-react";
import { RepositorySettingsCard } from "./RepositorySettingsCard";

export interface RepoItem {
  id: number;
  full_name: string;
  private: boolean;
  default_branch: string;
  language: string | null;
  html_url: string;
  updated_at: string;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function RepositoriesClient({
  repos,
  defaultMaxFiles,
  defaultMaxChangedLines,
}: {
  repos: RepoItem[];
  defaultMaxFiles: number;
  defaultMaxChangedLines: number;
}) {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const filteredRepos = q
    ? repos.filter(
        (r) =>
          r.full_name.toLowerCase().includes(q) ||
          (r.language ?? "").toLowerCase().includes(q)
      )
    : repos;

  const [selectedId, setSelectedId] = useState<number | null>(
    filteredRepos[0]?.id ?? null
  );

  const selectedRepo = filteredRepos.find((r) => r.id === selectedId) ?? null;

  const toggleSelect = (id: number) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6">
      {/* Top Card: Connected repositories */}
      <section className="rounded-xl bg-card border border-border overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 md:p-6 border-b border-border">
          <div className="space-y-1">
            <h3 className="text-[16px] font-semibold text-ink">
              Connected repositories
            </h3>
            <p className="text-[13px] text-muted-foreground">
              Click a repository row to configure settings; click again to close.
            </p>
          </div>
          <Link
            href="/repositories"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-[13px] font-medium text-ink hover:bg-background transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.8} />
            Sync GitHub App
          </Link>
        </div>

        {/* Desktop / Tablet Table */}
        <div className="hidden sm:block">
          <table className="w-full border-collapse text-left">
            <thead className="bg-background border-b border-border">
              <tr className="h-10">
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Repository
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Status
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                  Block On
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden lg:table-cell">
                  Skip Drafts
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right hidden lg:table-cell">
                  Reviews
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">
                  Last Review
                </th>
                <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRepos.slice(0, 10).map((repo) => {
                const isActive = repo.id === selectedId;
                return (
                  <tr
                    key={repo.id}
                    onClick={() => toggleSelect(repo.id)}
                    className={`h-12 cursor-pointer transition-colors ${
                      isActive ? "bg-primary-50" : "hover:bg-background"
                    }`}
                  >
                    <td className="px-4 font-mono text-[13px] font-medium text-primary">
                      {repo.full_name}
                    </td>
                    <td className="px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                        Connected
                      </span>
                    </td>
                    <td className="px-4 text-[13px] text-foreground hidden md:table-cell">
                      Error
                    </td>
                    <td className="px-4 text-[13px] text-foreground hidden lg:table-cell">
                      On
                    </td>
                    <td className="px-4 text-[13px] text-ink text-right tabular-nums hidden lg:table-cell">
                      0
                    </td>
                    <td className="px-4 text-[13px] text-muted-foreground tabular-nums hidden md:table-cell">
                      {formatDate(repo.updated_at)}
                    </td>
                    <td className="px-4 text-right">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[13px] font-medium text-primary hover:underline"
                      >
                        View
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="sm:hidden divide-y divide-border">
          {filteredRepos.slice(0, 10).map((repo) => {
            const isActive = repo.id === selectedId;
            return (
              <div
                key={repo.id}
                onClick={() => toggleSelect(repo.id)}
                className={`p-4 space-y-2 cursor-pointer transition-colors ${
                  isActive ? "bg-primary-50" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-mono text-[13px] font-medium text-primary truncate">
                    {repo.full_name}
                  </p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-bg text-success border border-success-border text-[11px] font-medium shrink-0">
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12px] text-muted-foreground">
                  <span>Block On: Error · Skip Drafts: On</span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-medium text-primary hover:underline"
                  >
                    View
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Card: Repository Settings (shown only when a repo is active) */}
      {selectedRepo ? (
        <RepositorySettingsCard
          key={selectedRepo.id}
          repoFullName={selectedRepo.full_name}
          defaultMaxFiles={defaultMaxFiles}
          defaultMaxChangedLines={defaultMaxChangedLines}
        />
      ) : null}
    </div>
  );
}
