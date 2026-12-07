export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Reviews This Month", value: "0", sub: "Connect a repository to start" },
          { label: "Findings This Month", value: "0", sub: "Static + AI-explained" },
          { label: "Error Findings", value: "0", sub: "Blocking issues caught" },
          { label: "Dismissal Rate", value: "0%", sub: "Across active rules" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-card border border-border p-4 lg:p-6 space-y-2"
          >
            <h6 className="text-[12px] leading-[18px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              {kpi.label}
            </h6>
            <p className="text-[24px] leading-[32px] font-bold text-ink tabular-nums">
              {kpi.value}
            </p>
            <p className="text-[12px] leading-[18px] text-muted-foreground">
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
