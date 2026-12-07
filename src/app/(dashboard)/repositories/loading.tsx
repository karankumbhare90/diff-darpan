export default function RepositoriesLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-8 w-44 rounded-lg bg-border" />
          <div className="h-4 w-72 rounded bg-border" />
        </div>
        <div className="h-10 w-24 rounded-lg bg-border" />
      </div>
      <div className="h-64 rounded-xl bg-card border border-border" />
    </div>
  );
}
