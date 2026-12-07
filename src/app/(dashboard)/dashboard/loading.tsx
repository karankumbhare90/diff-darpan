export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-8 w-64 rounded-lg bg-border" />
          <div className="h-4 w-80 rounded bg-border" />
        </div>
        <div className="h-10 w-40 rounded-lg bg-border" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-xl bg-card border border-border p-6" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-36 rounded-xl bg-card border border-border p-6" />
        <div className="h-36 rounded-xl bg-card border border-border p-6" />
      </div>
    </div>
  );
}
