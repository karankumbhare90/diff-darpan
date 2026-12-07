export default function SettingsLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-32 rounded-lg bg-border" />
        <div className="h-4 w-80 rounded bg-border" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-40 rounded-xl bg-card border border-border p-6" />
        <div className="h-40 rounded-xl bg-card border border-border p-6" />
      </div>
    </div>
  );
}
