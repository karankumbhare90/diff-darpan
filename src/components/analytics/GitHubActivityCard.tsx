"use client";

import { useMemo, useState } from "react";

export interface ContributionDay {
  date: string;
  contributionCount: number;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getTealCellClass(count: number): string {
  if (count === 0) return "bg-background border border-border";
  if (count <= 2) return "bg-primary-100";
  if (count <= 5) return "bg-primary-300";
  if (count <= 9) return "bg-primary-500";
  return "bg-primary";
}

export function GitHubActivityCard({
  weeks,
  totalContributions,
}: {
  weeks: ContributionWeek[] | null;
  totalContributions: number;
}) {
  const years = useMemo(() => {
    if (!weeks || weeks.length === 0) return ["2026", "2025", "2024"];
    const set = new Set<string>();
    for (const w of weeks) {
      for (const d of w.contributionDays) {
        set.add(d.date.slice(0, 4));
      }
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [weeks]);

  const [selectedYear, setSelectedYear] = useState(years[0] ?? "2026");

  const filteredWeeks = useMemo(() => {
    if (!weeks) return [];
    return weeks
      .map((w) => ({
        contributionDays: w.contributionDays.filter((d) =>
          d.date.startsWith(selectedYear)
        ),
      }))
      .filter((w) => w.contributionDays.length > 0);
  }, [weeks, selectedYear]);

  const yearTotal = useMemo(() => {
    if (!weeks) return 0;
    let sum = 0;
    for (const w of filteredWeeks) {
      for (const d of w.contributionDays) {
        sum += d.contributionCount;
      }
    }
    return sum || totalContributions;
  }, [weeks, filteredWeeks, totalContributions]);

  return (
    <div className="rounded-xl bg-card border border-border p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="text-[16px] font-semibold text-ink">GitHub Activity</h3>
          <p className="text-[13px] text-muted-foreground tabular-nums">
            {weeks
              ? `${yearTotal} contributions in ${selectedYear}`
              : "Connect GitHub to view contributions"}
          </p>
        </div>

        {weeks ? (
          <select
            aria-label="Select year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="h-9 px-3 rounded-lg bg-card border border-border text-[13px] font-medium text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      {weeks ? (
        <div className="space-y-3">
          <div className="overflow-x-auto pb-1">
            <div className="inline-block space-y-1.5">
              <div className="grid grid-cols-12 gap-2 text-[11px] font-medium text-muted-foreground">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
              <div className="inline-flex gap-1">
                {filteredWeeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.contributionDays.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.date}: ${day.contributionCount} contributions`}
                        className={`h-3 w-3 rounded-[3px] ${getTealCellClass(
                          day.contributionCount
                        )}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-1.5 text-[11px] text-muted-foreground">
            <span>Less</span>
            <span className="h-2.5 w-2.5 rounded-[2px] bg-background border border-border" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-primary-100" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-primary-300" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-primary-500" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-primary" />
            <span>More</span>
          </div>
        </div>
      ) : (
        <p className="text-[14px] text-muted-foreground">
          Sign in with GitHub to display your contribution heatmap.
        </p>
      )}
    </div>
  );
}
