export interface WebhookLogItem {
  id: string;
  repoName: string;
  prNumber: number;
  status: string;
  createdAt: string;
}

export function WebhookActivityCard({ logs }: { logs: WebhookLogItem[] }) {
  return (
    <div className="rounded-xl bg-card border border-border p-6 space-y-4">
      <div className="space-y-0.5">
        <h3 className="text-[16px] font-semibold text-ink">
          Webhook Delivery &amp; Activity Log
        </h3>
        <p className="text-[13px] text-muted-foreground">
          Recent GitHub pull request webhook triggers processed by DiffDarpan.
        </p>
      </div>

      {logs.length === 0 ? (
        <p className="text-[13px] text-muted-foreground">
          No webhook deliveries recorded yet. Open or update a pull request on a connected repository to see live events here.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {logs.map((log) => (
            <div
              key={log.id}
              className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-[13px]"
            >
              <div className="flex items-center gap-2">
                <span className="font-medium text-ink">{log.repoName}</span>
                <span className="text-muted-foreground">#{log.prNumber}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-accent text-primary capitalize">
                  {log.status}
                </span>
                <span className="text-[12px] text-muted-foreground tabular-nums">
                  {log.createdAt}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
