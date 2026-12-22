"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, Bell, CheckCircle2 } from "lucide-react";
import type { ReminderItem } from "@/lib/notifications/reminders";

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<ReminderItem[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/notifications")
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data: { items?: ReminderItem[] }) => {
        if (active && Array.isArray(data.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {
        // Ignore network errors in bell polling
      });
    return () => {
      active = false;
    };
  }, []);

  const hasAlerts = items.some(
    (i) => i.type === "pr_failed" || i.type === "review_blocked"
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Reminders and updates"
        className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-ink hover:bg-background transition-colors"
      >
        <Bell className="h-4 w-4" strokeWidth={1.8} />
        {hasAlerts ? (
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-accent" />
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 top-10 z-50 w-80 rounded-xl bg-card border border-border shadow-lg p-3 space-y-2">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="text-[13px] font-semibold text-ink">
              Reminders &amp; Updates
            </span>
            <span className="text-[12px] text-muted-foreground tabular-nums">
              {items.length}
            </span>
          </div>

          {items.length === 0 ? (
            <p className="py-4 text-center text-[13px] text-muted-foreground">
              No failed PRs or pending reminders.
            </p>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-1.5">
              {items.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-start gap-2.5 rounded-lg p-2 hover:bg-background transition-colors"
                >
                  {item.type === "review_completed" ? (
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" strokeWidth={1.8} />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" strokeWidth={1.8} />
                  )}
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-ink truncate">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      {item.message}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
