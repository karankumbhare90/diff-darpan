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
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 5 }, (_, i) => String(currentYear - i));
  }, []);

  const [selectedYear, setSelectedYear] = useState(years[0] ?? "2026");
  const [yearCache, setYearCache] = useState<
    Record<string, { weeks: ContributionWeek[]; totalContributions: number }>
  >({});
  const [loadingYear, setLoadingYear] = useState(false);

  async function handleYearChange(year: string) {
    setSelectedYear(year);
    if (yearCache[year] || !weeks) return;
    setLoadingYear(true);
    try {
      const res = await fetch(`/api/github/contributions?year=${year}`);
      if (res.ok) {
        const data = (await res.json()) as {
          weeks?: ContributionWeek[];
          totalContributions?: number;
        };
        if (Array.isArray(data.weeks)) {
          setYearCache((prev) => ({
            ...prev,
            [year]: {
              weeks: data.weeks ?? [],
              totalContributions: data.totalContributions ?? 0,
            },
          }));
        }
      }
    } finally {
      setLoadingYear(false);
    }
  }

  const activeData = yearCache[selectedYear];

  const filteredWeeks = useMemo(() => {
    if (activeData) return activeData.weeks;
    if (!weeks) return [];
    return weeks
      .map((w) => ({
        contributionDays: w.contributionDays.filter((d) =>
          d.date.startsWith(selectedYear)
        ),
      }))
      .filter((w) => w.contributionDays.length > 0);
  }, [activeData, weeks, selectedYear]);

  const yearTotal = useMemo(() => {
    if (activeData) return activeData.totalContributions;
    if (!weeks) return 0;
    let sum = 0;
    for (const w of filteredWeeks) {
      for (const d of w.contributionDays) {
        sum += d.contributionCount;
      }
    }
    return filteredWeeks.length > 0 ? sum : totalContributions;
  }, [activeData, weeks, filteredWeeks, totalContributions]);

  return (
    <div className="min-w-0 overflow-hidden rounded-xl bg-card border border-border p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="text-[16px] font-semibold text-ink">GitHub Activity</h3>
          <p className="text-[13px] text-muted-foreground tabular-nums">
            {weeks
              ? loadingYear
                ? `Loading ${selectedYear} contributions...`
                : `${yearTotal} contributions in ${selectedYear}`
              : "Connect GitHub to view contributions"}
          </p>
        </div>

        {weeks ? (
          <select
            aria-label="Select year"
            value={selectedYear}
            onChange={(e) => handleYearChange(e.target.value)}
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
